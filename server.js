const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config();

const pool = require('./db');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'electromart_dev_secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24
    }
  })
);

function requireCustomer(req, res, next) {
  if (!req.session?.customerId) {
    return res.status(401).json({ success: false, message: 'Customer authentication required' });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session?.adminId) {
    return res.status(401).json({ success: false, message: 'Admin authentication required' });
  }
  next();
}

// ============================================
// Public Catalog & Health
// ============================================

app.get('/api/products', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        p.product_id,
        p.product_name,
        p.description,
        p.price,
        p.stock_quantity,
        p.reorder_level,
        c.category_name,
        b.brand_name
      FROM products p
      INNER JOIN categories c ON p.category_id = c.category_id
      INNER JOIN brands b ON p.brand_id = b.brand_id
      WHERE p.is_active = 1
      ORDER BY p.product_id
    `);
    res.json(rows);
  } catch (err) {
    console.error('Products API Error:', err);
    res.status(500).json({ success: false, message: 'Failed to load products' });
  }
});

// ============================================
// Customer Auth & Profile (C1)
// ============================================

app.get('/api/auth/me', async (req, res) => {
  if (!req.session?.customerId) {
    return res.status(401).json({ success: false, message: 'Not logged in' });
  }
  try {
    const [rows] = await pool.query(
      'SELECT customer_id, full_name, email, phone, address FROM customers WHERE customer_id = ? LIMIT 1',
      [req.session.customerId]
    );
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Customer not found' });
    }
    res.json({ success: true, customer: rows[0] });
  } catch (err) {
    console.error('Auth Me Error:', err);
    res.status(500).json({ success: false, message: 'Failed to check session' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  const { full_name, email, phone, address, password } = req.body || {};
  if (!full_name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Full name, email, and password are required' });
  }

  try {
    const [existing] = await pool.query('SELECT customer_id FROM customers WHERE email = ? LIMIT 1', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'Email is already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO customers (full_name, email, password_hash, phone, address) VALUES (?, ?, ?, ?, ?)',
      [full_name, email, passwordHash, phone || null, address || null]
    );

    const customer = {
      customer_id: result.insertId,
      full_name,
      email,
      phone: phone || null,
      address: address || null
    };
    req.session.customerId = customer.customer_id;

    res.status(201).json({ success: true, customer });
  } catch (err) {
    console.error('Register Error:', err);
    res.status(500).json({ success: false, message: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT customer_id, full_name, email, password_hash, phone, address FROM customers WHERE email = ? LIMIT 1',
      [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    req.session.customerId = user.customer_id;
    res.json({
      success: true,
      customer: {
        customer_id: user.customer_id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        address: user.address
      }
    });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ success: false, message: 'Login failed' });
  }
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true, message: 'Logged out' });
  });
});

app.get('/api/auth/profile', requireCustomer, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT customer_id, full_name, email, phone, address FROM customers WHERE customer_id = ? LIMIT 1',
      [req.session.customerId]
    );
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }
    res.json({ success: true, customer: rows[0] });
  } catch (err) {
    console.error('Get Profile Error:', err);
    res.status(500).json({ success: false, message: 'Failed to load profile' });
  }
});

app.put('/api/auth/profile', requireCustomer, async (req, res) => {
  const { full_name, email, phone, address, password } = req.body || {};
  if (!full_name || !email) {
    return res.status(400).json({ success: false, message: 'Name and email are required' });
  }

  try {
    if (password) {
      const passwordHash = await bcrypt.hash(password, 10);
      await pool.query(
        'UPDATE customers SET full_name = ?, email = ?, phone = ?, address = ?, password_hash = ? WHERE customer_id = ?',
        [full_name, email, phone || null, address || null, passwordHash, req.session.customerId]
      );
    } else {
      await pool.query(
        'UPDATE customers SET full_name = ?, email = ?, phone = ?, address = ? WHERE customer_id = ?',
        [full_name, email, phone || null, address || null, req.session.customerId]
      );
    }

    res.json({
      success: true,
      customer: {
        customer_id: req.session.customerId,
        full_name,
        email,
        phone: phone || null,
        address: address || null
      }
    });
  } catch (err) {
    console.error('Update Profile Error:', err);
    res.status(500).json({ success: false, message: 'Failed to update profile' });
  }
});

// ============================================
// Cart (C3) & Orders / Checkout (C4, C5, D3)
// ============================================

async function getOrCreateCartId(conn, customerId) {
  const [rows] = await conn.query('SELECT cart_id FROM carts WHERE customer_id = ? LIMIT 1', [customerId]);
  if (rows.length > 0) return rows[0].cart_id;
  const [res] = await conn.query('INSERT INTO carts (customer_id) VALUES (?)', [customerId]);
  return res.insertId;
}

app.get('/api/cart', requireCustomer, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `
      SELECT
        ci.cart_item_id,
        ci.product_id,
        ci.quantity,
        p.product_name,
        p.price,
        p.stock_quantity,
        (ci.quantity * p.price) AS subtotal
      FROM carts c
      INNER JOIN cart_items ci ON c.cart_id = ci.cart_id
      INNER JOIN products p ON ci.product_id = p.product_id
      WHERE c.customer_id = ? AND p.is_active = 1
      ORDER BY ci.cart_item_id
      `,
      [req.session.customerId]
    );
    res.json({ success: true, items: rows });
  } catch (err) {
    console.error('Get Cart Error:', err);
    res.status(500).json({ success: false, message: 'Failed to load cart' });
  }
});

app.post('/api/cart/add', requireCustomer, async (req, res) => {
  const productId = Number(req.body?.product_id);
  const quantity = Number(req.body?.quantity) || 1;
  if (!productId || quantity <= 0) {
    return res.status(400).json({ success: false, message: 'Invalid product or quantity' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [prodRows] = await conn.query(
      'SELECT product_id, stock_quantity, is_active FROM products WHERE product_id = ? FOR UPDATE',
      [productId]
    );
    if (prodRows.length === 0 || !prodRows[0].is_active) {
      await conn.rollback();
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const cartId = await getOrCreateCartId(conn, req.session.customerId);
    const [existingRows] = await conn.query(
      'SELECT cart_item_id, quantity FROM cart_items WHERE cart_id = ? AND product_id = ? FOR UPDATE',
      [cartId, productId]
    );

    const nextQty = existingRows.length > 0 ? existingRows[0].quantity + quantity : quantity;
    if (nextQty > prodRows[0].stock_quantity) {
      await conn.rollback();
      return res.status(400).json({ success: false, message: 'Requested quantity exceeds stock' });
    }

    if (existingRows.length > 0) {
      await conn.query('UPDATE cart_items SET quantity = ? WHERE cart_item_id = ?', [nextQty, existingRows[0].cart_item_id]);
    } else {
      await conn.query('INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?)', [cartId, productId, quantity]);
    }

    await conn.commit();
    res.json({ success: true });
  } catch (err) {
    await conn.rollback();
    console.error('Add to Cart Error:', err);
    res.status(500).json({ success: false, message: 'Failed to add to cart' });
  } finally {
    conn.release();
  }
});

app.put('/api/cart/update', requireCustomer, async (req, res) => {
  const cartItemId = Number(req.body?.cart_item_id);
  const quantity = Number(req.body?.quantity);
  if (!cartItemId || !Number.isInteger(quantity) || quantity < 0) {
    return res.status(400).json({ success: false, message: 'Invalid cart item or quantity' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [rows] = await conn.query(
      `
      SELECT ci.cart_item_id, ci.product_id, p.stock_quantity
      FROM cart_items ci
      INNER JOIN carts c ON ci.cart_id = c.cart_id
      INNER JOIN products p ON ci.product_id = p.product_id
      WHERE ci.cart_item_id = ? AND c.customer_id = ?
      FOR UPDATE
      `,
      [cartItemId, req.session.customerId]
    );

    if (rows.length === 0) {
      await conn.rollback();
      return res.status(404).json({ success: false, message: 'Cart item not found' });
    }

    if (quantity === 0) {
      await conn.query('DELETE FROM cart_items WHERE cart_item_id = ?', [cartItemId]);
    } else {
      if (quantity > rows[0].stock_quantity) {
        await conn.rollback();
        return res.status(400).json({ success: false, message: 'Exceeds available stock' });
      }
      await conn.query('UPDATE cart_items SET quantity = ? WHERE cart_item_id = ?', [quantity, cartItemId]);
    }

    await conn.commit();
    res.json({ success: true });
  } catch (err) {
    await conn.rollback();
    console.error('Update Cart Error:', err);
    res.status(500).json({ success: false, message: 'Failed to update cart' });
  } finally {
    conn.release();
  }
});

app.delete('/api/cart/remove/:cartItemId', requireCustomer, async (req, res) => {
  const cartItemId = Number(req.params.cartItemId);
  try {
    await pool.query(
      `
      DELETE ci FROM cart_items ci
      INNER JOIN carts c ON ci.cart_id = c.cart_id
      WHERE ci.cart_item_id = ? AND c.customer_id = ?
      `,
      [cartItemId, req.session.customerId]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('Remove Cart Item Error:', err);
    res.status(500).json({ success: false, message: 'Failed to remove item' });
  }
});

app.post('/api/promo/validate', requireCustomer, async (req, res) => {
  const promoCodeStr = String(req.body?.promo_code || '').trim().toUpperCase();
  const subtotal = Number(req.body?.subtotal) || 0;

  if (!promoCodeStr) {
    return res.status(400).json({ success: false, message: 'Please enter a promo code' });
  }
  if (subtotal <= 0) {
    return res.status(400).json({ success: false, message: 'Your cart is empty' });
  }

  try {
    const [promoRows] = await pool.query(
      `
      SELECT *
      FROM promo_codes
      WHERE UPPER(code) = ? AND is_active = 1
        AND NOW() BETWEEN start_date AND end_date
      LIMIT 1
      `,
      [promoCodeStr]
    );

    if (promoRows.length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid or expired promo code' });
    }

    const promo = promoRows[0];
    if (promo.usage_limit !== null && Number(promo.times_used) >= Number(promo.usage_limit)) {
      return res.status(400).json({ success: false, message: 'Promo code usage limit reached' });
    }

    const [alreadyUsed] = await pool.query(
      'SELECT usage_id FROM promo_code_usage_new WHERE promo_code_id = ? AND customer_id = ? LIMIT 1',
      [promo.promo_code_id, req.session.customerId]
    );
    if (alreadyUsed.length > 0) {
      return res.status(400).json({ success: false, message: 'You have already used this promo code' });
    }

    let discountAmount = 0;
    if (promo.discount_type === 'Percentage') {
      discountAmount = Number(((subtotal * Number(promo.discount_value)) / 100).toFixed(2));
    } else {
      discountAmount = Math.min(subtotal, Number(promo.discount_value));
    }

    const totalAmount = Math.max(0, Number((subtotal - discountAmount).toFixed(2)));

    res.json({
      success: true,
      code: promo.code,
      discount_type: promo.discount_type,
      discount_value: Number(promo.discount_value),
      subtotal,
      discount_amount: discountAmount,
      total_amount: totalAmount
    });
  } catch (err) {
    console.error('Validate Promo Error:', err);
    res.status(500).json({ success: false, message: 'Failed to validate promo code' });
  }
});

app.post('/api/orders/checkout', requireCustomer, async (req, res) => {
  const promoCodeStr = String(req.body?.promo_code || '').trim().toUpperCase();
  const paymentMethod = ['COD', 'Card', 'Wallet'].includes(req.body?.payment_method)
    ? req.body.payment_method
    : 'COD';
  let shippingAddress = String(req.body?.shipping_address || '').trim();

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    if (!shippingAddress) {
      const [custRows] = await conn.query(
        'SELECT customer_id, address FROM customers WHERE customer_id = ? LIMIT 1',
        [req.session.customerId]
      );
      shippingAddress = String(custRows[0]?.address || '').trim();
    }
    if (!shippingAddress) {
      await conn.rollback();
      return res.status(400).json({ success: false, message: 'Shipping address is required' });
    }

    const [items] = await conn.query(
      `
      SELECT
        ci.product_id,
        ci.quantity,
        p.product_name,
        p.price,
        p.stock_quantity,
        p.is_active
      FROM carts c
      INNER JOIN cart_items ci ON c.cart_id = ci.cart_id
      INNER JOIN products p ON ci.product_id = p.product_id
      WHERE c.customer_id = ?
      FOR UPDATE
      `,
      [req.session.customerId]
    );

    if (items.length === 0) {
      await conn.rollback();
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    let subtotal = 0;
    for (const item of items) {
      if (!item.is_active || item.quantity > item.stock_quantity) {
        await conn.rollback();
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.product_name}`
        });
      }
      subtotal += Number(item.price) * Number(item.quantity);
    }

    let promoCodeId = null;
    let discountAmount = 0;

    if (promoCodeStr) {
      const [promoRows] = await conn.query(
        `
        SELECT *
        FROM promo_codes
        WHERE UPPER(code) = ? AND is_active = 1
          AND NOW() BETWEEN start_date AND end_date
        FOR UPDATE
        `,
        [promoCodeStr]
      );

      if (promoRows.length === 0) {
        await conn.rollback();
        return res.status(400).json({ success: false, message: 'Invalid or expired promo code' });
      }

      const promo = promoRows[0];
      if (promo.usage_limit !== null && Number(promo.times_used) >= Number(promo.usage_limit)) {
        await conn.rollback();
        return res.status(400).json({ success: false, message: 'Promo code usage limit reached' });
      }

      const [alreadyUsed] = await conn.query(
        'SELECT usage_id FROM promo_code_usage_new WHERE promo_code_id = ? AND customer_id = ? LIMIT 1',
        [promo.promo_code_id, req.session.customerId]
      );
      if (alreadyUsed.length > 0) {
        await conn.rollback();
        return res.status(400).json({ success: false, message: 'You have already used this promo code' });
      }

      promoCodeId = promo.promo_code_id;
      if (promo.discount_type === 'Percentage') {
        discountAmount = Number(((subtotal * Number(promo.discount_value)) / 100).toFixed(2));
      } else {
        discountAmount = Math.min(subtotal, Number(promo.discount_value));
      }
    }

    const totalAmount = Math.max(0, Number((subtotal - discountAmount).toFixed(2)));

    const [orderRes] = await conn.query(
      `
      INSERT INTO orders (customer_id, promo_code_id, status, subtotal, discount_amount, total_amount, shipping_address)
      VALUES (?, ?, 'Confirmed', ?, ?, ?, ?)
      `,
      [req.session.customerId, promoCodeId, subtotal, discountAmount, totalAmount, shippingAddress]
    );
    const orderId = orderRes.insertId;

    for (const item of items) {
      await conn.query(
        'INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)',
        [orderId, item.product_id, item.quantity, item.price]
      );
      await conn.query(
        'UPDATE products SET stock_quantity = stock_quantity - ? WHERE product_id = ?',
        [item.quantity, item.product_id]
      );
    }

    if (promoCodeId) {
      await conn.query(
        'INSERT INTO promo_code_usage_new (promo_code_id, customer_id, order_id) VALUES (?, ?, ?)',
        [promoCodeId, req.session.customerId, orderId]
      );
      await conn.query(
        'UPDATE promo_codes SET times_used = times_used + 1 WHERE promo_code_id = ?',
        [promoCodeId]
      );
    }

    await conn.query(
      `
      INSERT INTO payments (order_id, payment_method, payment_status, amount, payment_date)
      VALUES (?, ?, ?, ?, NOW())
      `,
      [orderId, paymentMethod, paymentMethod === 'COD' ? 'Pending' : 'Completed', totalAmount]
    );

    await conn.query(
      `
      DELETE ci FROM cart_items ci
      INNER JOIN carts c ON ci.cart_id = c.cart_id
      WHERE c.customer_id = ?
      `,
      [req.session.customerId]
    );

    await conn.commit();
    res.status(201).json({
      success: true,
      order_id: orderId,
      subtotal,
      discount_amount: discountAmount,
      total_amount: totalAmount,
      payment_method: paymentMethod,
      payment_status: paymentMethod === 'COD' ? 'Pending' : 'Completed'
    });
  } catch (err) {
    await conn.rollback();
    console.error('Checkout Error:', err);
    res.status(500).json({ success: false, message: err.message || 'Checkout failed' });
  } finally {
    conn.release();
  }
});

app.get('/api/orders', requireCustomer, async (req, res) => {
  try {
    const [orders] = await pool.query(
      `
      SELECT
        o.order_id,
        o.order_date,
        o.status,
        o.subtotal,
        o.discount_amount,
        o.total_amount,
        o.shipping_address,
        pay.payment_method,
        pay.payment_status
      FROM orders o
      LEFT JOIN payments pay ON o.order_id = pay.order_id
      WHERE o.customer_id = ?
      ORDER BY o.order_id DESC
      `,
      [req.session.customerId]
    );

    for (const order of orders) {
      const [items] = await pool.query(
        `
        SELECT
          oi.order_item_id,
          oi.product_id,
          oi.quantity,
          oi.unit_price,
          (oi.quantity * oi.unit_price) AS item_total,
          p.product_name
        FROM order_items oi
        INNER JOIN products p ON oi.product_id = p.product_id
        WHERE oi.order_id = ?
        `,
        [order.order_id]
      );
      order.items = items;
    }

    res.json({ success: true, orders });
  } catch (err) {
    console.error('Get Orders Error:', err);
    res.status(500).json({ success: false, message: 'Failed to load orders' });
  }
});

// ============================================
// Admin Auth & Dashboard (A1 - A5)
// ============================================

app.get('/api/admin/auth/me', async (req, res) => {
  if (!req.session?.adminId) {
    return res.status(401).json({ success: false, message: 'Not logged in as admin' });
  }
  try {
    const [rows] = await pool.query(
      'SELECT admin_id, full_name, email FROM admins WHERE admin_id = ? LIMIT 1',
      [req.session.adminId]
    );
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Admin not found' });
    }
    res.json({ success: true, admin: rows[0] });
  } catch (err) {
    console.error('Admin Auth Me Error:', err);
    res.status(500).json({ success: false, message: 'Failed to check admin session' });
  }
});

app.post('/api/admin/auth/register', async (req, res) => {
  const { full_name, email, password } = req.body || {};
  if (!full_name || !email || !password) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  try {
    const [existing] = await pool.query('SELECT admin_id FROM admins WHERE email = ? LIMIT 1', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'Admin email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO admins (full_name, email, password_hash) VALUES (?, ?, ?)',
      [full_name, email, passwordHash]
    );

    const admin = { admin_id: result.insertId, full_name, email };
    req.session.adminId = admin.admin_id;
    res.status(201).json({ success: true, admin });
  } catch (err) {
    console.error('Admin Register API Error:', err);
    res.status(500).json({ success: false, message: 'Failed to create admin account' });
  }
});

app.post('/api/admin/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT admin_id, full_name, email, password_hash FROM admins WHERE email = ? LIMIT 1',
      [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }

    const valid = await bcrypt.compare(password, rows[0].password_hash);
    if (!valid) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }

    const admin = { admin_id: rows[0].admin_id, full_name: rows[0].full_name, email: rows[0].email };
    req.session.adminId = admin.admin_id;
    res.json({ success: true, admin });
  } catch (err) {
    console.error('Admin Login API Error:', err);
    res.status(500).json({ success: false, message: 'Admin login failed' });
  }
});

app.post('/api/admin/auth/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true, message: 'Admin logged out' });
  });
});

app.get('/api/admin/categories', requireAdmin, async (req, res) => {
  const [rows] = await pool.query('SELECT category_id, category_name FROM categories ORDER BY category_name');
  res.json(rows);
});

app.get('/api/admin/brands', requireAdmin, async (req, res) => {
  const [rows] = await pool.query('SELECT brand_id, brand_name FROM brands ORDER BY brand_name');
  res.json(rows);
});

app.get('/api/admin/products', requireAdmin, async (req, res) => {
  const [rows] = await pool.query(`
    SELECT
      p.*,
      c.category_name,
      b.brand_name
    FROM products p
    INNER JOIN categories c ON p.category_id = c.category_id
    INNER JOIN brands b ON p.brand_id = b.brand_id
    ORDER BY p.product_id DESC
  `);
  res.json(rows);
});

app.post('/api/admin/products', requireAdmin, async (req, res) => {
  const { product_name, description, price, stock_quantity, reorder_level, category_id, brand_id, is_active } = req.body || {};
  if (!product_name || Number(price) <= 0 || !category_id || !brand_id) {
    return res.status(400).json({ success: false, message: 'Valid product name, price, category, and brand are required' });
  }

  try {
    const [result] = await pool.query(
      `
      INSERT INTO products (product_name, description, price, stock_quantity, reorder_level, category_id, brand_id, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        product_name,
        description || null,
        Number(price),
        Number(stock_quantity) || 0,
        Number(reorder_level) || 5,
        Number(category_id),
        Number(brand_id),
        Number(is_active) === 0 ? 0 : 1
      ]
    );
    res.status(201).json({ success: true, product_id: result.insertId });
  } catch (err) {
    console.error('Create Product Error:', err);
    res.status(500).json({ success: false, message: 'Failed to create product' });
  }
});

app.put('/api/admin/products/:id', requireAdmin, async (req, res) => {
  const productId = Number(req.params.id);
  const { product_name, description, price, reorder_level, category_id, brand_id, is_active } = req.body || {};

  try {
    await pool.query(
      `
      UPDATE products
      SET product_name = ?, description = ?, price = ?, reorder_level = ?, category_id = ?, brand_id = ?, is_active = ?
      WHERE product_id = ?
      `,
      [
        product_name,
        description || null,
        Number(price),
        Number(reorder_level) || 5,
        Number(category_id),
        Number(brand_id),
        Number(is_active) === 0 ? 0 : 1,
        productId
      ]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('Update Product Error:', err);
    res.status(500).json({ success: false, message: 'Failed to update product' });
  }
});

app.get('/api/admin/stock', requireAdmin, async (req, res) => {
  const [productsRows] = await pool.query(`
    SELECT product_id, product_name, stock_quantity, reorder_level,
           (stock_quantity <= reorder_level) AS is_low_stock
    FROM products
    ORDER BY is_low_stock DESC, product_id
  `);
  const [suppliersRows] = await pool.query('SELECT supplier_id, supplier_name FROM suppliers ORDER BY supplier_name');
  const [spRows] = await pool.query('SELECT supplier_id, product_id, supplier_price, lead_time_days FROM supplier_products');

  res.json({
    products: productsRows,
    suppliers: suppliersRows,
    supplierProducts: spRows
  });
});

app.get('/api/admin/supplier-orders', requireAdmin, async (req, res) => {
  const [orders] = await pool.query(`
    SELECT so.*, s.supplier_name
    FROM supplier_orders so
    INNER JOIN suppliers s ON so.supplier_id = s.supplier_id
    ORDER BY so.supplier_order_id DESC
  `);

  for (const o of orders) {
    const [items] = await pool.query(`
      SELECT soi.*, p.product_name
      FROM supplier_order_items soi
      INNER JOIN products p ON soi.product_id = p.product_id
      WHERE soi.supplier_order_id = ?
    `, [o.supplier_order_id]);
    o.items = items;
  }

  res.json(orders);
});

app.post('/api/admin/supplier-orders', requireAdmin, async (req, res) => {
  const { supplier_id, expected_date, items } = req.body || {};
  if (!supplier_id || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Supplier and at least one item are required' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    let totalAmount = 0;
    for (const item of items) {
      totalAmount += Number(item.quantity_ordered) * Number(item.unit_cost);
    }

    const [soRes] = await conn.query(
      `
      INSERT INTO supplier_orders (supplier_id, expected_date, status, total_amount)
      VALUES (?, ?, 'Confirmed', ?)
      `,
      [Number(supplier_id), expected_date || null, totalAmount]
    );

    const supplierOrderId = soRes.insertId;
    for (const item of items) {
      await conn.query(
        `
        INSERT INTO supplier_order_items (supplier_order_id, product_id, quantity_ordered, quantity_received, unit_cost)
        VALUES (?, ?, ?, 0, ?)
        `,
        [supplierOrderId, Number(item.product_id), Number(item.quantity_ordered), Number(item.unit_cost)]
      );
    }

    await conn.commit();
    res.status(201).json({ success: true, supplier_order_id: supplierOrderId });
  } catch (err) {
    await conn.rollback();
    console.error('Create Supplier Order Error:', err);
    res.status(500).json({ success: false, message: 'Failed to create supplier order' });
  } finally {
    conn.release();
  }
});

app.post('/api/admin/supplier-orders/:id/receive', requireAdmin, async (req, res) => {
  const supplierOrderId = Number(req.params.id);
  const notes = req.body?.notes || 'Received';

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [soItems] = await conn.query(
      'SELECT supplier_order_item_id, quantity_ordered, quantity_received FROM supplier_order_items WHERE supplier_order_id = ? FOR UPDATE',
      [supplierOrderId]
    );
    if (soItems.length === 0) {
      await conn.rollback();
      return res.status(404).json({ success: false, message: 'Supplier order not found' });
    }

    const [recRes] = await conn.query(
      'INSERT INTO supplier_receipts (supplier_order_id, notes) VALUES (?, ?)',
      [supplierOrderId, notes]
    );
    const receiptId = recRes.insertId;

    for (const soi of soItems) {
      const remaining = Number(soi.quantity_ordered) - Number(soi.quantity_received);
      if (remaining > 0) {
        await conn.query(
          'INSERT INTO supplier_receipt_items (receipt_id, supplier_order_item_id, quantity_received) VALUES (?, ?, ?)',
          [receiptId, soi.supplier_order_item_id, remaining]
        );
      }
    }

    await conn.commit();
    res.json({ success: true });
  } catch (err) {
    await conn.rollback();
    console.error('Receive Supplier Order Error:', err);
    res.status(500).json({ success: false, message: err.message || 'Failed to confirm receipt' });
  } finally {
    conn.release();
  }
});

app.get('/api/admin/promo-codes', requireAdmin, async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM promo_codes ORDER BY promo_code_id DESC');
  res.json(rows);
});

app.post('/api/admin/promo-codes', requireAdmin, async (req, res) => {
  const { code, discount_type, discount_value, usage_limit, start_date, end_date, is_active } = req.body || {};
  if (!code || !discount_type || Number(discount_value) <= 0 || !start_date || !end_date) {
    return res.status(400).json({ success: false, message: 'All required promo fields must be valid' });
  }

  try {
    await pool.query(
      `
      INSERT INTO promo_codes (code, discount_type, discount_value, start_date, end_date, usage_limit, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        String(code).trim().toUpperCase(),
        discount_type,
        Number(discount_value),
        start_date,
        end_date,
        usage_limit ? Number(usage_limit) : null,
        Number(is_active) === 0 ? 0 : 1
      ]
    );
    res.status(201).json({ success: true });
  } catch (err) {
    console.error('Create Promo Error:', err);
    res.status(500).json({ success: false, message: 'Failed to create promo code' });
  }
});

app.patch('/api/admin/promo-codes/:id/toggle', requireAdmin, async (req, res) => {
  const promoId = Number(req.params.id);
  await pool.query(
    'UPDATE promo_codes SET is_active = IF(is_active = 1, 0, 1) WHERE promo_code_id = ?',
    [promoId]
  );
  res.json({ success: true });
});

app.get('/api/admin/reports', requireAdmin, async (req, res) => {
  const [[salesReport], [topCustomers], [bestSellers], [pendingSupplierOrders], [promoUsageReport]] =
    await Promise.all([
      pool.query('SELECT * FROM vw_sales_report ORDER BY order_id DESC'),
      pool.query('SELECT * FROM vw_top_customers ORDER BY total_spent DESC'),
      pool.query('SELECT * FROM vw_best_sellers ORDER BY total_sold DESC'),
      pool.query('SELECT * FROM vw_pending_supplier_orders ORDER BY supplier_order_id DESC'),
      pool.query('SELECT * FROM vw_promo_usage_report ORDER BY promo_code_id DESC')
    ]);

  res.json({
    salesReport,
    topCustomers,
    bestSellers,
    pendingSupplierOrders,
    promoUsageReport
  });
});

app.listen(PORT, () => {
  console.log(`ElectroMart is running at http://localhost:${PORT}`);
});
