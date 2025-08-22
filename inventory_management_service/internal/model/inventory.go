package model

type Inventory struct {
	ProductID        string `json:"productId"`
	AvailableQuantity int    `json:"availableQuantity"`
}

// InventoryUpdateRequest represents the request to update inventory quantity
// swagger:model
//
type InventoryUpdateRequest struct {
	Quantity int `json:"quantity" binding:"required"`
}
