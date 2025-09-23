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

// SearchGames searches games with filters and pagination
func (h *GameHandler) SearchGames(c *gin.Context) {
	var filters models.SearchFilters

	// Bind query parameters
	if err := c.ShouldBindQuery(&filters); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid search parameters",
		})
		return
	}

	// Set default values
	if filters.Page <= 0 {
		filters.Page = 1
	}
	if filters.Limit <= 0 {
		filters.Limit = 12
	}
	if filters.SortBy == "" {
		filters.SortBy = "name"
	}
	if filters.SortOrder == "" {
		filters.SortOrder = "asc"
	}

	// Build query
	query := h.db.Model(&models.Game{}).Where("is_active = ?", true)

	// Apply search filter
	if filters.Query != "" {
		query = query.Where("LOWER(name) LIKE LOWER(?) OR LOWER(description) LIKE LOWER(?)",
			"%"+filters.Query+"%", "%"+filters.Query+"%")
	}

	// Apply category filter
	if filters.Category != "" {
		query = query.Where("category = ?", filters.Category)
	}

	// Apply publisher filter
	if filters.Publisher != "" {
		query = query.Where("publisher = ?", filters.Publisher)
	}

	// Apply price range filter
	if filters.MinPrice > 0 {
		query = query.Where("min_price >= ?", filters.MinPrice)
	}
	if filters.MaxPrice > 0 {
		query = query.Where("max_price <= ? OR max_price = 0", filters.MaxPrice)
	}

	// Count total records
	var total int64
	if err := query.Count(&total).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to count games",
		})
		return
	}

	// Apply sorting
	switch filters.SortBy {
	case "name":
		query = query.Order("name " + filters.SortOrder)
	case "price":
		query = query.Order("min_price " + filters.SortOrder)
	case "popularity":
		query = query.Order("popularity_score " + filters.SortOrder)
	default:
		query = query.Order("name asc")
	}

	// Apply pagination
	offset := (filters.Page - 1) * filters.Limit
	query = query.Offset(offset).Limit(filters.Limit)

	// Execute query
	var games []models.Game
	if err := query.Preload("Denominations", "is_active = ?", true).Find(&games).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to fetch games",
		})
		return
	}

	// Calculate pagination info
	totalPages := int((total + int64(filters.Limit) - 1) / int64(filters.Limit))
	hasNext := filters.Page < totalPages
	hasPrevious := filters.Page > 1

	response := models.SearchResponse{
		Games:       games,
		Total:       total,
		Page:        filters.Page,
		Limit:       filters.Limit,
		TotalPages:  totalPages,
		HasNext:     hasNext,
		HasPrevious: hasPrevious,
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    response,
	})
}

// GetFilterOptions returns available filter options
func (h *GameHandler) GetFilterOptions(c *gin.Context) {
	var categories []string
	var publishers []string

	// Get unique categories
	if err := h.db.Model(&models.Game{}).
		Where("is_active = ? AND category != ''", true).
		Distinct("category").
		Pluck("category", &categories).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to fetch categories",
		})
		return
	}

	// Get unique publishers
	if err := h.db.Model(&models.Game{}).
		Where("is_active = ? AND publisher != ''", true).
		Distinct("publisher").
		Pluck("publisher", &publishers).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to fetch publishers",
		})
		return
	}

	// Get price range
	var minPrice, maxPrice int
	h.db.Model(&models.Game{}).
		Where("is_active = ?", true).
		Select("MIN(min_price)").
		Scan(&minPrice)
	h.db.Model(&models.Game{}).
		Where("is_active = ?", true).
		Select("MAX(CASE WHEN max_price > 0 THEN max_price ELSE min_price END)").
		Scan(&maxPrice)

	priceRange := map[string]int{
		"min": minPrice,
		"max": maxPrice,
	}

	sortOptions := []models.SortOption{
		{Value: "name", Label: "Name A-Z"},
		{Value: "name_desc", Label: "Name Z-A"},
		{Value: "price", Label: "Price Low to High"},
		{Value: "price_desc", Label: "Price High to Low"},
		{Value: "popularity", Label: "Most Popular"},
	}

	options := models.FilterOptions{
		Categories:  categories,
		Publishers:  publishers,
		PriceRange:  priceRange,
		SortOptions: sortOptions,
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    options,
	})
}

// GetGameSuggestions returns game suggestions for autocomplete
func (h *GameHandler) GetGameSuggestions(c *gin.Context) {
	query := c.Query("q")
	if query == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Query parameter 'q' is required",
		})
		return
	}

	var games []models.Game
	if err := h.db.Select("id, name, slug, icon, category").
		Where("is_active = ? AND LOWER(name) LIKE LOWER(?)", true, "%"+query+"%").
		Limit(10).
		Find(&games).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to fetch suggestions",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    games,
	})
}
