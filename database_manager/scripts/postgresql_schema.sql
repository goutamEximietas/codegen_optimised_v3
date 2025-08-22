-- PostgreSQL Schema Creation Script

-- Table: Orders
CREATE TABLE Orders (
    order_id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL,
    order_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL
);

-- Table: Inventory
CREATE TABLE Inventory (
    item_id SERIAL PRIMARY KEY,
    warehouse_id INT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL DEFAULT 0,
    last_updated TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Table: StockAdjustments
CREATE TABLE StockAdjustments (
    adjustment_id SERIAL PRIMARY KEY,
    item_id INT NOT NULL REFERENCES Inventory(item_id) ON DELETE CASCADE,
    adjustment_type VARCHAR(50) NOT NULL,
    quantity_changed INT NOT NULL,
    adjustment_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    reason TEXT
);

-- Table: WarehouseTasks
CREATE TABLE WarehouseTasks (
    task_id SERIAL PRIMARY KEY,
    task_type VARCHAR(100) NOT NULL,
    related_order_id INT REFERENCES Orders(order_id) ON DELETE SET NULL,
    assigned_to VARCHAR(100),
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

-- Indexes
CREATE INDEX idx_orders_status ON Orders(status);
CREATE INDEX idx_inventory_warehouse ON Inventory(warehouse_id);
CREATE INDEX idx_stockadjustments_item ON StockAdjustments(item_id);
CREATE INDEX idx_warehousetasks_status ON WarehouseTasks(status);
