package controller

import (
	"inventory_management_service/internal/model"
	"inventory_management_service/internal/service"
	"net/http"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(r *gin.Engine, invService *service.InventoryService) {
	r.GET("/inventory", func(c *gin.Context) {
		productId := c.Query("productId")
		inv := invService.GetInventory(productId)
		c.JSON(http.StatusOK, inv)
	})

	r.PUT("/inventory/:productId", func(c *gin.Context) {
		productId := c.Param("productId")
		var req model.InventoryUpdateRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}
		inv := invService.UpdateInventory(productId, req.Quantity)
		c.JSON(http.StatusOK, inv)
	})
}
