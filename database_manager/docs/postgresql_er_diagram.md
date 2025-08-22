# ER Diagram for PostgreSQL Schema

This file contains the ER diagram representation for the PostgreSQL schema covering Orders, Inventory, Stock Adjustments, and Warehouse Tasks.

(Note: ER diagram image or detailed textual representation to be added here.)

Entities:
- Orders
- Inventory
- StockAdjustments
- WarehouseTasks

Relationships:
- Orders linked to Inventory via order items
- StockAdjustments linked to Inventory
- WarehouseTasks linked to Inventory and Orders

Design Notes:
- Primary keys and foreign keys defined for referential integrity
- Normalized schema to reduce redundancy
