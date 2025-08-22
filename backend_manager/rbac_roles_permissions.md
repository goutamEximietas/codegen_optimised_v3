# RBAC Roles and Permissions Matrix

| Role          | Description                     | Permissions                                   |
|---------------|---------------------------------|----------------------------------------------|
| Admin         | Full access to all resources    | Create, Read, Update, Delete on all services |
| OrderManager  | Manage orders                   | Create, Read, Update orders                   |
| InventoryMgr  | Manage inventory                | Read, Update inventory                         |
| WarehouseOp   | Operate warehouse tasks        | Read, Update warehouse tasks                   |
| Viewer        | Read-only access                | Read access to all services                    |

---

This matrix guides authorization enforcement in services and API Gateway.