USE electromart_test;

DELIMITER $$

CREATE TRIGGER trg_products_prevent_negative_stock
BEFORE UPDATE ON products
FOR EACH ROW
BEGIN
    IF NEW.stock_quantity < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Stock quantity cannot be negative';
    END IF;
END$$

CREATE TRIGGER trg_promo_usage_before_insert
BEFORE INSERT ON promo_code_usage
FOR EACH ROW
BEGIN
    DECLARE v_limit INT;
    DECLARE v_used INT;
    DECLARE v_active TINYINT;

    SELECT usage_limit, times_used, is_active
    INTO v_limit, v_used, v_active
    FROM promo_codes
    WHERE promo_code_id = NEW.promo_code_id;

    IF v_active <> 1 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Promo code is inactive';
    END IF;

    IF v_limit IS NOT NULL AND v_used >= v_limit THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Promo code usage limit reached';
    END IF;
END$$

CREATE TRIGGER trg_promo_usage_after_insert
AFTER INSERT ON promo_code_usage
FOR EACH ROW
BEGIN
    UPDATE promo_codes
    SET times_used = times_used + 1
    WHERE promo_code_id = NEW.promo_code_id;
END$$

CREATE TRIGGER trg_supplier_receipt_items_after_insert
AFTER INSERT ON supplier_receipt_items
FOR EACH ROW
BEGIN
    DECLARE v_product_id INT;
    DECLARE v_supplier_order_id INT;
    DECLARE v_ordered INT;
    DECLARE v_received INT;
    DECLARE v_total_ordered INT;
    DECLARE v_total_received INT;

    SELECT supplier_order_id, product_id, quantity_ordered, quantity_received
    INTO v_supplier_order_id, v_product_id, v_ordered, v_received
    FROM supplier_order_items
    WHERE supplier_order_item_id = NEW.supplier_order_item_id;

    IF (v_received + NEW.quantity_received) > v_ordered THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Received quantity exceeds ordered quantity';
    END IF;

    UPDATE supplier_order_items
    SET quantity_received = quantity_received + NEW.quantity_received
    WHERE supplier_order_item_id = NEW.supplier_order_item_id;

    UPDATE products
    SET stock_quantity = stock_quantity + NEW.quantity_received
    WHERE product_id = v_product_id;

    SELECT COALESCE(SUM(quantity_ordered), 0),
           COALESCE(SUM(quantity_received), 0)
    INTO v_total_ordered, v_total_received
    FROM supplier_order_items
    WHERE supplier_order_id = v_supplier_order_id;

    IF v_total_received >= v_total_ordered AND v_total_ordered > 0 THEN
        UPDATE supplier_orders
        SET status = 'Received'
        WHERE supplier_order_id = v_supplier_order_id;
    ELSEIF v_total_received > 0 THEN
        UPDATE supplier_orders
        SET status = 'Partially Received'
        WHERE supplier_order_id = v_supplier_order_id;
    END IF;
END$$

DELIMITER ;