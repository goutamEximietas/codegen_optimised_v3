package service

import (
	"inventory_management_service/internal/model"
	"log"
)

type InventoryService struct {
	inventory map[string]int
}

func NewInventoryService() *InventoryService {
	return &InventoryService{
		inventory: make(map[string]int),
	}
}

func (s *InventoryService) GetInventory(productId string) *model.Inventory {
	qty, ok := s.inventory[productId]
	if !ok {
		qty = 0
	}
	return &model.Inventory{
		ProductID:        productId,
		AvailableQuantity: qty,
	}
}

func (s *InventoryService) UpdateInventory(productId string, quantity int) *model.Inventory {
	// Update inventory quantity
	s.inventory[productId] = quantity
	log.Printf("Inventory updated for product %s: %d", productId, quantity)
	return s.GetInventory(productId)
}

func (s *InventoryService) ProcessOrderEvent(orderEvent string) {
	// TODO: Parse orderEvent JSON and update inventory accordingly
	log.Printf("Received order event: %s", orderEvent)
}
