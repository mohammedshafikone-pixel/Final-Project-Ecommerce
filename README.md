# ElectroMart — E-Commerce Order Processing System

## Project Overview

ElectroMart is an e-commerce and inventory-management website for an electronics store. It supports two user roles:

- **Customers:** Create an account, sign in and out, browse and search products, manage a database-backed shopping cart, check out, optionally apply promo codes, and review previous orders.
- **Admins:** Manage products, monitor stock, create and receive supplier orders, manage promo codes, and review store reports.

## Team

| Student ID | Student Name |
|---|---|
| 2304095 | Mohammed Shafik Abdelfatah |
| 2304094 | Mohamed Ibrahim Mohamed |
| 2304100 | Zohair Saeed Mohamed |

## Technologies

- Node.js
- Express.js
- MySQL
- mysql2
- express-session
- bcryptjs
- dotenv
- HTML
- CSS
- JavaScript

## Project Structure

The submission is organized as follows:

```text
ElectroMart_Submission/
├── report.pdf
├── database_DDL.sql
├── database_DML.sql
├── database_triggers.sql
├── README.md
├── .gitignore
├── screenshots/
└── website/
    ├── server.js
    ├── db.js
    ├── package.json
    ├── package-lock.json
    ├── .env.example
    └── public/
        ├── index.html
        ├── app.js
        ├── products.js
        ├── style.css
        └── images/
```

The `website/.env` file must be created locally and must not be committed to GitHub.

## Requirements Before Running

1. Install Node.js and MySQL Server.
2. Open MySQL Workbench and connect to your local MySQL server.
3. Create the project database by executing:

   ```sql
   CREATE DATABASE electromart_test;
   USE electromart_test;
   ```

4. Select the `electromart_test` database.
5. Execute the submitted SQL files in the following order:

   - **`database_DDL.sql`** — Creates the database tables, keys, constraints, and reporting views.
   - **`database_DML.sql`** — Inserts demonstration records into the database.
   - **`database_triggers.sql`** — Creates the database triggers used for stock validation, supplier receipts, and promo-code usage.

6. Create a local environment file named `.env` inside the `website/` directory.

   Use the following configuration as a template and replace the placeholder values with your local settings:

   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=electromart_test
   SESSION_SECRET=replace_with_a_long_random_secret
   PORT=3000
   ```

> **Important:** Run the SQL files in the specified order on a newly created or intentionally reset project database. The DDL file contains `DROP TABLE IF EXISTS` statements and can replace existing tables. Back up important data before running it.

## Install and Start the Website

Open PowerShell in the `website/` directory and execute:

```powershell
npm install
npm start
```

After the server starts, open:

```text
http://localhost:3000
```

To check the server health endpoint, open:

```text
http://localhost:3000/api/health
```

The expected successful health response is HTTP 200.

If port 3000 is already occupied, stop the previous development server before starting the application again, or configure another available port in the `.env` file.

## Main Functionality

### Admin Features

- **A1 — Products:** Add new products and update existing product information.
- **A2 — Stock:** Inspect product stock levels and initiate supplier replenishment for low-stock items.
- **A3 — Supplier Orders:** Record supplier-order receipts. Receipt processing updates received quantities, product stock, and supplier-order status through database logic.
- **A4 — Promo Codes:** View, create, and manage promotional codes.
- **A5 — Reports:** View sales reports, top customers, best sellers, pending supplier orders, and promo-code usage reports.

### Customer Features

- **C1 — Account Management:** Sign up, log in, log out, and update profile information.
- **C2 — Product Search and Browsing:** Search products, browse categories, and view product availability.
- **C3 — Shopping Cart:** Add, update, and remove cart items. Cart data is stored in the database for signed-in customers.
- **C4 — Checkout:** Submit orders, optionally apply promo codes, and create associated order and payment records.
- **C5 — Order History:** View previous orders belonging to the signed-in customer.

## Database Design

The submitted database schema uses plural table names and contains the following 18 tables:

1. `admins`
2. `customers`
3. `categories`
4. `brands`
5. `products`
6. `suppliers`
7. `supplier_products`
8. `supplier_orders`
9. `supplier_order_items`
10. `supplier_receipts`
11. `supplier_receipt_items`
12. `promo_codes`
13. `carts`
14. `cart_items`
15. `orders`
16. `order_items`
17. `promo_code_usage`
18. `payments`

### Reporting Views

The database includes six views:

- `vw_sales_report`
- `vw_top_customers`
- `vw_best_sellers`
- `vw_pending_supplier_orders`
- `vw_promo_usage_report`
- `vw_low_stock`

These views support the store's reporting and inventory-monitoring functionality.

The relational design uses primary keys, foreign keys, unique constraints, and other integrity rules to maintain relationships between customers, orders, products, suppliers, receipts, shopping carts, and promo-code usage.

### Database Triggers

The separate `database_triggers.sql` file defines four triggers:

- `trg_products_prevent_negative_stock` — Prevents product stock from becoming negative during updates.
- `trg_supplier_receipt_items_after_insert` — Updates received quantities, product stock, and supplier-order status when supplier receipt items are recorded.
- `trg_promo_usage_before_insert` — Validates promo-code activity and usage limits before recording usage.
- `trg_promo_usage_after_insert` — Increments the usage counter after a promo-code usage record is inserted.

The triggers must be created after loading the demonstration records, following the SQL installation order described above.

## Transactions and Data Integrity

### Checkout Transaction

The checkout workflow uses a database transaction to maintain consistency.

The workflow includes:

1. Locking relevant cart and product rows.
2. Validating product availability and stock quantities.
3. Validating promo-code conditions when a code is provided.
4. Creating the order and its order items.
5. Updating product stock.
6. Recording promo-code usage when applicable.
7. Creating payment information.
8. Clearing the customer's cart.
9. Committing the transaction.

If an error occurs, the transaction is rolled back to prevent incomplete order processing.

### Supplier Receipt Transaction

The supplier-order receiving workflow also uses a database transaction.

It records supplier receipts and their receipt items. The corresponding database trigger updates received quantities, product stock, and supplier-order status.

### Integrity Constraints

The database uses integrity mechanisms including:

- Primary keys.
- Foreign keys.
- Unique constraints.
- Check constraints for valid prices and quantities.
- Non-negative stock and reorder values.
- Database triggers for additional business rules.

These mechanisms help maintain valid and consistent database records.

## Database Normalization (3NF)

The database design separates business entities into related tables to reduce unnecessary data duplication and improve consistency.

### First Normal Form (1NF)

Each table represents a specific subject. Columns contain atomic values, and each row is identified by a primary key.

### Second Normal Form (2NF)

Non-key attributes depend on the entire primary key. For example, the supplier-product association uses a composite key for the supplier/product relationship, and attributes of that association belong to the complete key.

### Third Normal Form (3NF)

Non-key attributes depend on the key, the whole key, and nothing but the key.

For example:

- Customer information is stored separately in `customers`.
- Product category and brand information are stored in `categories` and `brands`.
- Order line details are stored in `order_items` rather than repeated as columns in `orders`.
- Supplier information is stored separately from supplier orders.

This structure reduces update anomalies and unnecessary duplication.

## Screenshots

The `screenshots/` directory contains screenshots of the implemented customer and admin interfaces.

The project report (`report.pdf`) includes application screenshots documenting the main website functionality and user interfaces.

## Submission Verification

The following items should be checked before final submission:

- Confirm that the ERD accurately represents all 18 database tables and their actual foreign-key relationships.
- Verify that the submitted DDL, DML, and trigger files work together on a clean database.
- Verify that demonstration records are sufficient to demonstrate the customer and admin features.
- Confirm that demo account passwords correspond to valid bcrypt password hashes.
- Test promo-code creation, application, and usage-limit validation.
- Verify supplier receipt processing and stock updates.
- Test the copied `website/` directory using only the submitted README and SQL files.
- Confirm that screenshots in the report represent the submitted application.
- Confirm that `.gitignore` excludes environment files, dependencies, and local backup files.

## Security and GitHub

Never upload the following files or information to a public repository:

- `.env`
- Database passwords.
- Session secrets.
- `node_modules/`
- Files containing private credentials.

The `.env.example` file may be committed because it contains placeholder configuration values rather than real credentials.

Before publishing the repository, review all files and confirm that no credentials, secrets, or unnecessary local backups are included.

## Development Verification

During development, the application successfully returned HTTP 200 from the `/api/health` endpoint, and its main customer and admin workflows were tested.

These results describe the development verification state. The final submission should also be tested using a clean setup and the exact files included in the repository.