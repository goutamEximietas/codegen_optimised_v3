-- Integration Tests for PostgreSQL Stored Procedures
-- Test transactional operations on Orders, Inventory, Stock Adjustments, and Warehouse Tasks

BEGIN;

-- Test create_order
SELECT create_order(1, 'Pending', 150.00) AS new_order_id;

-- Test update_inventory_quantity
-- Assume item_id 1 exists
SELECT update_inventory_quantity(1, 20);

-- Test add_stock_adjustment
SELECT add_stock_adjustment(1, 'Restock', 20, 'Initial stock received') AS adjustment_id;

-- Test create_warehouse_task
SELECT create_warehouse_task('Pick', 2, 'Open', 1) AS new_task_id;

-- Verify data integrity
-- Check orders count
SELECT COUNT(*) FROM orders;
-- Check inventory quantity for item_id 1
SELECT quantity FROM inventory WHERE item_id = 1;
-- Check stock adjustments count
SELECT COUNT(*) FROM stock_adjustments;
-- Check warehouse tasks count
SELECT COUNT(*) FROM warehouse_tasks;

-- Test transaction rollback
SAVEPOINT sp1;
BEGIN;
    -- Intentionally cause error
    SELECT update_inventory_quantity(9999, 10); -- Non-existent item_id
EXCEPTION WHEN OTHERS THEN
    ROLLBACK TO SAVEPOINT sp1;
END;

COMMIT;

-- End of tests
