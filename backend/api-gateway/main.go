package main

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
)

func main() {
	router := gin.Default()

	// Health check endpoint
	router.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"status": "ok"})
	})

	// TODO: Implement OAuth2, API Key, JWT validation and RBAC middleware

	if err := router.Run(":8083"); err != nil {
		log.Fatalf("Failed to run API Gateway: %v", err)
	}
}
