package kafka

import (
	"context"
	"inventory_management_service/internal/service"
	"log"

	"github.com/segmentio/kafka-go"
)

func StartConsumer(invService *service.InventoryService) {
	reader := kafka.NewReader(kafka.ReaderConfig{
		Brokers: []string{"localhost:9092"},
		Topic:   "orders",
		GroupID: "inventory-service-group",
	})
	defer reader.Close()

	for {
		m, err := reader.ReadMessage(context.Background())
		if err != nil {
			log.Printf("Error reading message: %v", err)
			continue
		}
		log.Printf("Message received: %s = %s", string(m.Key), string(m.Value))
		invService.ProcessOrderEvent(string(m.Value))
	}
}
