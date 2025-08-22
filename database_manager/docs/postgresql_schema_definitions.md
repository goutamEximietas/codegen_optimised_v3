# PostgreSQL Schema Definitions

## Tables

### Orders
- order_id (PK)
- customer_id
- order_date
- status
- total_amount

### Inventory
- item_id (PK)
- warehouse_id
- product_name
- quantity
- last_updated

### StockAdjustments
- adjustment_id (PK)
- item_id (FK)
- adjustment_type
- quantity_changed
- adjustment_date
- reason

### WarehouseTasks
- task_id (PK)
- task_type
- related_order_id (FK)
- assigned_to
- status
- created_at
- completed_at

## Constraints
- Foreign keys linking Orders to WarehouseTasks and Inventory
- Indexes to be defined in later phase

## Next Steps
- Implementation by SeniorDatabaseDeveloper
