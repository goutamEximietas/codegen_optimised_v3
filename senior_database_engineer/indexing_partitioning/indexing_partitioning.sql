-- Indexing and Partitioning Strategies for Performance Optimization

-- Indexes for Orders Table
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_order_date ON orders(order_date);

-- Indexes for Inventory Table
CREATE INDEX IF NOT EXISTS idx_inventory_location ON inventory(location);

-- Indexes for Stock Adjustments Table
CREATE INDEX IF NOT EXISTS idx_stock_adjustments_adjustment_date ON stock_adjustments(adjustment_date);

-- Partitioning Strategy
-- Partition orders table by order_date monthly for large datasets

-- Step 1: Create parent partitioned table
CREATE TABLE IF NOT EXISTS orders_partitioned (
    order_id SERIAL NOT NULL,
    customer_id INT NOT NULL,
    order_date DATE NOT NULL,
    status VARCHAR(50) NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
) PARTITION BY RANGE (order_date);

-- Step 2: Create partitions for recent months
CREATE TABLE IF NOT EXISTS orders_2024_06 PARTITION OF orders_partitioned
    FOR VALUES FROM ('2024-06-01') TO ('2024-07-01');

CREATE TABLE IF NOT EXISTS orders_2024_07 PARTITION OF orders_partitioned
    FOR VALUES FROM ('2024-07-01') TO ('2024-08-01');

-- Additional partitions can be created similarly

-- Performance Testing Queries
-- Query to test index usage
EXPLAIN ANALYZE SELECT * FROM orders WHERE status = 'Pending';

EXPLAIN ANALYZE SELECT * FROM orders_partitioned WHERE order_date >= '2024-06-01' AND order_date < '2024-07-01';

-- Rationale:
-- Indexes improve lookup speed on frequently filtered columns.
-- Partitioning large tables by date improves query performance and maintenance.
