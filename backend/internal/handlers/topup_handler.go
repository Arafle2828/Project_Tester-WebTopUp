package handlers

import (
	"net/http"
	"time"

	"gametop-backend/internal/models"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"gorm.io/gorm"
)

// TopupHandler handles top-up related requests
type TopupHandler struct {
	db *gorm.DB
}

// NewTopupHandler creates a new top-up handler
func NewTopupHandler(db *gorm.DB) *TopupHandler {
	return &TopupHandler{db: db}
}

// CreateTopupRequest represents the request body for creating a top-up
type CreateTopupRequest struct {
	GameID          string `json:"game_id" binding:"required"`
	DenominationID  string `json:"denomination_id" binding:"required"`
	PaymentMethodID string `json:"payment_method_id" binding:"required"`
	CustomerGameID  string `json:"customer_game_id" binding:"required"`
	CustomerEmail   string `json:"customer_email"`
	CustomerPhone   string `json:"customer_phone"`
}

// CreateTopup creates a new top-up transaction
func (h *TopupHandler) CreateTopup(c *gin.Context) {
	var req CreateTopupRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": err.Error(),
		})
		return
	}

	// Parse UUIDs
	gameID, err := uuid.Parse(req.GameID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid game ID",
		})
		return
	}

	denomID, err := uuid.Parse(req.DenominationID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid denomination ID",
		})
		return
	}

	paymentID, err := uuid.Parse(req.PaymentMethodID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid payment method ID",
		})
		return
	}

	// Verify game exists and is active
	var game models.Game
	if err := h.db.Where("id = ? AND is_active = ?", gameID, true).First(&game).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Game not found",
		})
		return
	}

	// Verify denomination exists and belongs to game
	var denomination models.Denomination
	if err := h.db.Where("id = ? AND game_id = ? AND is_active = ?", denomID, gameID, true).First(&denomination).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Denomination not found",
		})
		return
	}

	// Verify payment method exists and is active
	var paymentMethod models.PaymentMethod
	if err := h.db.Where("id = ? AND is_active = ?", paymentID, true).First(&paymentMethod).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Payment method not found",
		})
		return
	}

	// Create transaction
	transaction := models.Transaction{
		GameID:          gameID,
		DenominationID:  denomID,
		PaymentMethodID: paymentID,
		CustomerGameID:  req.CustomerGameID,
		CustomerEmail:   req.CustomerEmail,
		CustomerPhone:   req.CustomerPhone,
		Amount:          denomination.Price,
		Currency:        "IDR",
		Status:          "pending",
		PaymentStatus:   "pending",
	}

	if err := h.db.Create(&transaction).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to create transaction",
		})
		return
	}

	// Create transaction log
	log := models.TransactionLog{
		TransactionID: transaction.ID,
		Status:        "pending",
		Message:       "Transaction created",
	}
	h.db.Create(&log)

	// Load relationships for response
	h.db.Preload("Game").Preload("Denomination").Preload("PaymentMethod").First(&transaction, transaction.ID)

	c.JSON(http.StatusCreated, gin.H{
		"success": true,
		"data":    transaction,
		"message": "Transaction created successfully",
	})
}

// GetTopup returns a specific transaction
func (h *TopupHandler) GetTopup(c *gin.Context) {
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
	if err := h.db.Preload("Game").Preload("Denomination").Preload("PaymentMethod").Preload("Logs").First(&transaction, transactionID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Transaction not found",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    transaction,
	})
}

// GetTopupStatus returns the status of a transaction
func (h *TopupHandler) GetTopupStatus(c *gin.Context) {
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
	if err := h.db.Select("id, status, payment_status, created_at, updated_at").First(&transaction, transactionID).Error; err != nil {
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
			"status":         transaction.Status,
			"payment_status": transaction.PaymentStatus,
			"created_at":     transaction.CreatedAt,
			"updated_at":     transaction.UpdatedAt,
		},
	})
}

// VerifyTopup verifies and completes a transaction
func (h *TopupHandler) VerifyTopup(c *gin.Context) {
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
	if err := h.db.First(&transaction, transactionID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Transaction not found",
		})
		return
	}

	// Update transaction status
	now := time.Now()
	transaction.Status = "success"
	transaction.PaymentStatus = "paid"
	transaction.CompletedAt = &now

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
		Status:        "success",
		Message:       "Transaction completed successfully",
	}
	h.db.Create(&log)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Transaction verified successfully",
		"data":    transaction,
	})
}

// GetAllTransactions returns all transactions (admin only)
func (h *TopupHandler) GetAllTransactions(c *gin.Context) {
	var transactions []models.Transaction

	if err := h.db.Preload("Game").Preload("Denomination").Preload("PaymentMethod").Find(&transactions).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to fetch transactions",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    transactions,
	})
}

// UpdateTransactionStatus updates transaction status (admin only)
func (h *TopupHandler) UpdateTransactionStatus(c *gin.Context) {
	id := c.Param("id")
	transactionID, err := uuid.Parse(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid transaction ID",
		})
		return
	}

	var req struct {
		Status string `json:"status" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": err.Error(),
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

	transaction.Status = req.Status
	if req.Status == "success" {
		now := time.Now()
		transaction.CompletedAt = &now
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
		Message:       "Status updated by admin",
	}
	h.db.Create(&log)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Transaction status updated successfully",
		"data":    transaction,
	})
}
