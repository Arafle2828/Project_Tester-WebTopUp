package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

// HealthCheck returns the health status of the API
func HealthCheck(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"status":  "OK",
		"message": "GameTop API is running",
		"version": "1.0.0",
	})
}

// AdminDashboard returns admin dashboard data
func AdminDashboard(c *gin.Context) {
	// This would typically fetch dashboard statistics from the database
	dashboardData := gin.H{
		"total_transactions":   150,
		"total_revenue":        15000000,
		"active_games":         8,
		"active_users":         500,
		"today_transactions":   25,
		"today_revenue":        2500000,
		"pending_transactions": 5,
		"failed_transactions":  3,
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    dashboardData,
	})
}
