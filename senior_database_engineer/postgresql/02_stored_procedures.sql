-- Stored Procedures for transactional operations on Orders, Inventory, Stock Adjustments, and Warehouse Tasks

-- Procedure to create a new order
CREATE OR REPLACE FUNCTION create_order(p_customer_id INT, p_status VARCHAR, p_total_amount NUMERIC)
RETURNS INT AS $$
DECLARE
    v_order_id INT;
BEGIN
    INSERT INTO orders (customer_id, status, total_amount)
    VALUES (p_customer_id, p_status, p_total_amount)
    RETURNING order_id INTO v_order_id;
    RETURN v_order_id;
EXCEPTION WHEN OTHERS THEN
    RAISE EXCEPTION 'Error creating order: %', SQLERRM;
END;
$$ LANGUAGE plpgsql;

-- Procedure to update inventory quantity
CREATE OR REPLACE FUNCTION update_inventory_quantity(p_item_id INT, p_quantity_change INT)
RETURNS VOID AS $$
BEGIN
    UPDATE inventory
    SET quantity = quantity + p_quantity_change,
        last_updated = NOW()
    WHERE item_id = p_item_id;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Inventory item with id % not found', p_item_id;
    END IF;
EXCEPTION WHEN OTHERS THEN
    RAISE EXCEPTION 'Error updating inventory quantity: %', SQLERRM;
END;
$$ LANGUAGE plpgsql;

-- Procedure to add stock adjustment
CREATE OR REPLACE FUNCTION add_stock_adjustment(p_item_id INT, p_adjustment_type VARCHAR, p_quantity_change INT, p_reason TEXT)
RETURNS INT AS $$
DECLARE
    v_adjustment_id INT;
BEGIN
    INSERT INTO stock_adjustments (item_id, adjustment_type, quantity_change, reason)
    VALUES (p_item_id, p_adjustment_type, p_quantity_change, p_reason)
    RETURNING adjustment_id INTO v_adjustment_id;
    -- Update inventory quantity accordingly
    PERFORM update_inventory_quantity(p_item_id, p_quantity_change);
    RETURN v_adjustment_id;
EXCEPTION WHEN OTHERS THEN
    RAISE EXCEPTION 'Error adding stock adjustment: %', SQLERRM;
END;
$$ LANGUAGE plpgsql;

-- Procedure to create a warehouse task
CREATE OR REPLACE FUNCTION create_warehouse_task(p_task_type VARCHAR, p_assigned_to INT, p_status VARCHAR, p_priority INT)
RETURNS INT AS $$
DECLARE
    v_task_id INT;
BEGIN
    INSERT INTO warehouse_tasks (task_type, assigned_to, status, priority)
    VALUES (p_task_type, p_assigned_to, p_status, p_priority)
    RETURNING task_id INTO v_task_id;
    RETURN v_task_id;
EXCEPTION WHEN OTHERS THEN
    RAISE EXCEPTION 'Error creating warehouse task: %', SQLERRM;
END;
$$ LANGUAGE plpgsql;

-- Test cases for stored procedures
-- Note: These are example calls; actual unit tests should be implemented in a testing framework

-- SELECT create_order(1, 'Pending', 100.00);
-- SELECT update_inventory_quantity(1, 10);
-- SELECT add_stock_adjustment(1, 'Restock', 10, 'Received new shipment');
-- SELECT create_warehouse_task('Pick', 2, 'Open', 1);
