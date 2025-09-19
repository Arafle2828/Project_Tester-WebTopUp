package handlers

import (
	"net/http"

	"gametop-backend/internal/models"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"gorm.io/gorm"
)

// PaymentHandler handles payment related requests
type PaymentHandler struct {
	db *gorm.DB
}

// NewPaymentHandler creates a new payment handler
func NewPaymentHandler(db *gorm.DB) *PaymentHandler {
	return &PaymentHandler{db: db}
}

// GetPaymentMethods returns all payment methods
func (h *PaymentHandler) GetPaymentMethods(c *gin.Context) {
	var paymentMethods []models.PaymentMethod

	if err := h.db.Where("is_active = ?", true).Find(&paymentMethods).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to fetch payment methods",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    paymentMethods,
	})
}

// GetPaymentMethod returns a specific payment method
func (h *PaymentHandler) GetPaymentMethod(c *gin.Context) {
	id := c.Param("id")
	paymentID, err := uuid.Parse(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid payment method ID",
		})
		return
	}

	var paymentMethod models.PaymentMethod
	if err := h.db.Where("id = ? AND is_active = ?", paymentID, true).First(&paymentMethod).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Payment method not found",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    paymentMethod,
	})
}

// CreatePaymentMethod creates a new payment method (admin only)
func (h *PaymentHandler) CreatePaymentMethod(c *gin.Context) {
	var paymentMethod models.PaymentMethod

	if err := c.ShouldBindJSON(&paymentMethod); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": err.Error(),
		})
		return
	}

	if err := h.db.Create(&paymentMethod).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to create payment method",
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"success": true,
		"data":    paymentMethod,
		"message": "Payment method created successfully",
	})
}

// UpdatePaymentMethod updates a payment method (admin only)
func (h *PaymentHandler) UpdatePaymentMethod(c *gin.Context) {
	id := c.Param("id")
	paymentID, err := uuid.Parse(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid payment method ID",
		})
		return
	}

	var paymentMethod models.PaymentMethod
	if err := h.db.First(&paymentMethod, paymentID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Payment method not found",
		})
		return
	}

	var updateData models.PaymentMethod
	if err := c.ShouldBindJSON(&updateData); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": err.Error(),
		})
		return
	}

	// Update specific fields
	if updateData.Name != "" {
		paymentMethod.Name = updateData.Name
	}
	if updateData.Type != "" {
		paymentMethod.Type = updateData.Type
	}
	if updateData.Description != "" {
		paymentMethod.Description = updateData.Description
	}
	if updateData.Icon != "" {
		paymentMethod.Icon = updateData.Icon
	}
	if updateData.AdminFee != 0 {
		paymentMethod.AdminFee = updateData.AdminFee
	}
	paymentMethod.IsActive = updateData.IsActive

	if err := h.db.Save(&paymentMethod).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to update payment method",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    paymentMethod,
		"message": "Payment method updated successfully",
	})
}

// DeletePaymentMethod soft deletes a payment method (admin only)
func (h *PaymentHandler) DeletePaymentMethod(c *gin.Context) {
	id := c.Param("id")
	paymentID, err := uuid.Parse(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid payment method ID",
		})
		return
	}

	var paymentMethod models.PaymentMethod
	if err := h.db.First(&paymentMethod, paymentID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Payment method not found",
		})
		return
	}

	// Soft delete by setting is_active to false
	paymentMethod.IsActive = false
	if err := h.db.Save(&paymentMethod).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to delete payment method",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Payment method deleted successfully",
	})
}

// GetPaymentMethodsByType returns payment methods filtered by type
func (h *PaymentHandler) GetPaymentMethodsByType(c *gin.Context) {
	paymentType := c.Param("type")

	var paymentMethods []models.PaymentMethod
	if err := h.db.Where("type = ? AND is_active = ?", paymentType, true).Find(&paymentMethods).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to fetch payment methods",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    paymentMethods,
	})
}

// ProcessPayment handles payment processing callback
func (h *PaymentHandler) ProcessPayment(c *gin.Context) {
	var req struct {
		TransactionID string `json:"transaction_id" binding:"required"`
		PaymentID     string `json:"payment_id" binding:"required"`
		Status        string `json:"status" binding:"required"`
		Amount        int    `json:"amount" binding:"required"`
		Signature     string `json:"signature" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": err.Error(),
		})
		return
	}

	transactionID, err := uuid.Parse(req.TransactionID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid transaction ID",
		})
		return
	}

	var transaction models.Transaction
	if err := h.db.First(&transaction, transactionID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Transaction not found",
		})
		return
	}

	// Update transaction payment status
	transaction.PaymentStatus = req.Status
	transaction.PaymentID = req.PaymentID

	if req.Status == "paid" {
		transaction.Status = "success"
	} else if req.Status == "failed" || req.Status == "cancelled" {
		transaction.Status = "failed"
	}

	if err := h.db.Save(&transaction).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to update transaction",
		})
		return
	}

	// Create transaction log
	log := models.TransactionLog{
		TransactionID: transaction.ID,
		Status:        req.Status,
		Message:       "Payment status updated via callback",
	}
	h.db.Create(&log)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Payment processed successfully",
	})
}

// HandleWebhook handles payment gateway webhooks
func (h *PaymentHandler) HandleWebhook(c *gin.Context) {
	// This would handle webhooks from payment gateways like Midtrans, Xendit, etc.
	var webhookData map[string]interface{}

	if err := c.ShouldBindJSON(&webhookData); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid webhook data",
		})
		return
	}

	// Process webhook based on payment gateway
	// This is a simplified implementation
	c.JSON(http.StatusOK, gin.H{
		"status": "received",
	})
}

// GetPaymentStatus returns payment status for a transaction
func (h *PaymentHandler) GetPaymentStatus(c *gin.Context) {
	id := c.Param("id")
	transactionID, err := uuid.Parse(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid transaction ID",
		})
		return
	}

	var transaction models.Transaction
	if err := h.db.Select("id, payment_status, payment_id, status, updated_at").First(&transaction, transactionID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Transaction not found",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": gin.H{
			"id":             transaction.ID,
			"payment_status": transaction.PaymentStatus,
			"payment_id":     transaction.PaymentID,
			"status":         transaction.Status,
			"updated_at":     transaction.UpdatedAt,
		},
	})
}
