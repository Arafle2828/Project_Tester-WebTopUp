package handlers

import (
	"net/http"

	"gametop-backend/internal/models"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"gorm.io/gorm"
)

// GameHandler handles game-related requests
type GameHandler struct {
	db *gorm.DB
}

// NewGameHandler creates a new game handler
func NewGameHandler(db *gorm.DB) *GameHandler {
	return &GameHandler{db: db}
}

// GetGames returns all active games
func (h *GameHandler) GetGames(c *gin.Context) {
	var games []models.Game

	if err := h.db.Where("is_active = ?", true).Find(&games).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to fetch games",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    games,
	})
}

// GetGame returns a specific game by ID or slug
func (h *GameHandler) GetGame(c *gin.Context) {
	id := c.Param("id")
	var game models.Game

	// Try to find by ID first, then by slug
	err := h.db.Where("id = ? AND is_active = ?", id, true).First(&game).Error
	if err != nil {
		err = h.db.Where("slug = ? AND is_active = ?", id, true).First(&game).Error
		if err != nil {
			c.JSON(http.StatusNotFound, gin.H{
				"error":   "Not Found",
				"message": "Game not found",
			})
			return
		}
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    game,
	})
}

// GetGameDenominations returns denominations for a specific game
func (h *GameHandler) GetGameDenominations(c *gin.Context) {
	id := c.Param("id")
	var game models.Game

	// Find game by ID or slug
	err := h.db.Where("id = ? AND is_active = ?", id, true).First(&game).Error
	if err != nil {
		err = h.db.Where("slug = ? AND is_active = ?", id, true).First(&game).Error
		if err != nil {
			c.JSON(http.StatusNotFound, gin.H{
				"error":   "Not Found",
				"message": "Game not found",
			})
			return
		}
	}

	var denominations []models.Denomination
	if err := h.db.Where("game_id = ? AND is_active = ?", game.ID, true).Find(&denominations).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to fetch denominations",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    denominations,
	})
}

// CreateGame creates a new game (admin only)
func (h *GameHandler) CreateGame(c *gin.Context) {
	var game models.Game

	if err := c.ShouldBindJSON(&game); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": err.Error(),
		})
		return
	}

	if err := h.db.Create(&game).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to create game",
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"success": true,
		"data":    game,
		"message": "Game created successfully",
	})
}

// UpdateGame updates an existing game (admin only)
func (h *GameHandler) UpdateGame(c *gin.Context) {
	id := c.Param("id")
	gameID, err := uuid.Parse(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid game ID",
		})
		return
	}

	var game models.Game
	if err := h.db.First(&game, gameID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Game not found",
		})
		return
	}

	var updateData models.Game
	if err := c.ShouldBindJSON(&updateData); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": err.Error(),
		})
		return
	}

	// Update specific fields
	if updateData.Name != "" {
		game.Name = updateData.Name
	}
	if updateData.Slug != "" {
		game.Slug = updateData.Slug
	}
	if updateData.Description != "" {
		game.Description = updateData.Description
	}
	if updateData.Icon != "" {
		game.Icon = updateData.Icon
	}
	if updateData.MinPrice != 0 {
		game.MinPrice = updateData.MinPrice
	}
	game.IsActive = updateData.IsActive

	if err := h.db.Save(&game).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to update game",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    game,
		"message": "Game updated successfully",
	})
}

// DeleteGame soft deletes a game (admin only)
func (h *GameHandler) DeleteGame(c *gin.Context) {
	id := c.Param("id")
	gameID, err := uuid.Parse(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid game ID",
		})
		return
	}

	var game models.Game
	if err := h.db.First(&game, gameID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Game not found",
		})
		return
	}

	// Soft delete by setting is_active to false
	game.IsActive = false
	if err := h.db.Save(&game).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to delete game",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Game deleted successfully",
	})
}

// CreateDenomination creates a new denomination for a game (admin only)
func (h *GameHandler) CreateDenomination(c *gin.Context) {
	gameID := c.Param("id")
	gameUUID, err := uuid.Parse(gameID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid game ID",
		})
		return
	}

	// Verify game exists
	var game models.Game
	if err := h.db.First(&game, gameUUID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Game not found",
		})
		return
	}

	var denomination models.Denomination
	if err := c.ShouldBindJSON(&denomination); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": err.Error(),
		})
		return
	}

	denomination.GameID = gameUUID

	if err := h.db.Create(&denomination).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to create denomination",
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"success": true,
		"data":    denomination,
		"message": "Denomination created successfully",
	})
}

// UpdateDenomination updates an existing denomination (admin only)
func (h *GameHandler) UpdateDenomination(c *gin.Context) {
	id := c.Param("id")
	denomID, err := uuid.Parse(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid denomination ID",
		})
		return
	}

	var denomination models.Denomination
	if err := h.db.First(&denomination, denomID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Denomination not found",
		})
		return
	}

	var updateData models.Denomination
	if err := c.ShouldBindJSON(&updateData); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": err.Error(),
		})
		return
	}

	// Update specific fields
	if updateData.Value != 0 {
		denomination.Value = updateData.Value
	}
	if updateData.Price != 0 {
		denomination.Price = updateData.Price
	}
	if updateData.Label != "" {
		denomination.Label = updateData.Label
	}
	denomination.IsActive = updateData.IsActive

	if err := h.db.Save(&denomination).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to update denomination",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    denomination,
		"message": "Denomination updated successfully",
	})
}

// DeleteDenomination soft deletes a denomination (admin only)
func (h *GameHandler) DeleteDenomination(c *gin.Context) {
	id := c.Param("id")
	denomID, err := uuid.Parse(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid denomination ID",
		})
		return
	}

	var denomination models.Denomination
	if err := h.db.First(&denomination, denomID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Denomination not found",
		})
		return
	}

	// Soft delete by setting is_active to false
	denomination.IsActive = false
	if err := h.db.Save(&denomination).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to delete denomination",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Denomination deleted successfully",
	})
}
