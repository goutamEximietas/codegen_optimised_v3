package main

import (
	"inventory_management_service/internal/controller"
	"inventory_management_service/internal/kafka"
	"inventory_management_service/internal/service"
	"log"

	"github.com/gin-gonic/gin"
)

func main() {
	// Initialize service
	invService := service.NewInventoryService()

	// Start Kafka consumer
	go kafka.StartConsumer(invService)

	// Setup Gin router
	r := gin.Default()

	// Register routes
	controller.RegisterRoutes(r, invService)

	// Start HTTP server
	if err := r.Run(":8081"); err != nil {
		log.Fatalf("Failed to run server: %v", err)
	}
}
