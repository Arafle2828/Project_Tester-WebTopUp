package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"gametop-backend/internal/config"
	"gametop-backend/internal/database"
	"gametop-backend/internal/handlers"
	"gametop-backend/internal/middleware"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using system environment variables")
	}

	// Load configuration
	cfg := config.Load()

	// Initialize database
	db, err := database.Connect(cfg)
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
	defer func() {
		if err := database.Close(db); err != nil {
			log.Printf("Error closing database: %v", err)
		}
	}()

	// Test database connection
	if err := database.TestConnection(db); err != nil {
		log.Fatalf("Database connection test failed: %v", err)
	}

	// Set gin mode
	if cfg.Environment == "production" {
		gin.SetMode(gin.ReleaseMode)
	}

	// Initialize router
	router := gin.New()

	// Add middleware
	router.Use(middleware.Logger())
	router.Use(middleware.Recovery())
	router.Use(middleware.CORS())
	router.Use(middleware.RateLimit())

	// Initialize handlers
	gameHandler := handlers.NewGameHandler(db)
	topupHandler := handlers.NewTopupHandler(db)
	paymentHandler := handlers.NewPaymentHandler(db)
	contactHandler := handlers.NewContactHandler()
	uploadHandler := handlers.NewUploadHandler("./uploads")

	// Serve static files (uploaded images)
	router.Static("/uploads", "./uploads")

	// API routes
	api := router.Group("/api/v1")
	{
		// Health check
		api.GET("/health", handlers.HealthCheck)

		// Upload routes
		upload := api.Group("/upload")
		{
			upload.POST("/image", uploadHandler.UploadImage)
			upload.POST("/images", uploadHandler.UploadMultipleImages)
			upload.DELETE("/image/:filename", uploadHandler.DeleteImage)
			upload.GET("/image/:filename", uploadHandler.GetImageInfo)
		}

		// Games routes
		games := api.Group("/games")
		{
			games.GET("", gameHandler.GetGames)
			games.GET("/search", gameHandler.SearchGames)
			games.GET("/suggestions", gameHandler.GetGameSuggestions)
			games.GET("/filter-options", gameHandler.GetFilterOptions)
			games.GET("/:id", gameHandler.GetGame)
			games.GET("/:id/denominations", gameHandler.GetGameDenominations)
			// Admin routes for games
			games.POST("", gameHandler.CreateGame)
			games.PUT("/:id", gameHandler.UpdateGame)
			games.DELETE("/:id", gameHandler.DeleteGame)
		}

		// Top-up routes
		topup := api.Group("/topup")
		{
			topup.POST("", topupHandler.CreateTopup)
			topup.GET("/:id", topupHandler.GetTopup)
			topup.GET("/:id/status", topupHandler.GetTopupStatus)
			topup.POST("/:id/verify", topupHandler.VerifyTopup)
		}

		// Payment routes
		payment := api.Group("/payment")
		{
			payment.GET("/methods", paymentHandler.GetPaymentMethods)
			payment.POST("/process", paymentHandler.ProcessPayment)
			payment.POST("/webhook", paymentHandler.HandleWebhook)
			payment.GET("/status/:id", paymentHandler.GetPaymentStatus)
		}

		// Contact routes
		contact := api.Group("/contact")
		{
			contact.POST("", contactHandler.SendMessage)
		}

		// Admin routes (protected)
		admin := api.Group("/admin")
		admin.Use(middleware.Auth())
		{
			admin.GET("/dashboard", handlers.AdminDashboard)
			admin.GET("/transactions", topupHandler.GetAllTransactions)
			admin.PUT("/transactions/:id/status", topupHandler.UpdateTransactionStatus)
		}
	}

	// Start server
	srv := &http.Server{
		Addr:         ":" + cfg.Port,
		Handler:      router,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	// Start server in a goroutine
	go func() {
		log.Printf("🚀 Server starting on port %s", cfg.Port)
		log.Printf("🌍 Environment: %s", cfg.Environment)
		log.Printf("📊 Health check: http://localhost:%s/api/v1/health", cfg.Port)

		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Failed to start server: %v", err)
		}
	}()

	// Wait for interrupt signal to gracefully shutdown the server
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	log.Println("🛑 Shutting down server...")

	// Graceful shutdown with timeout
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	if err := srv.Shutdown(ctx); err != nil {
		log.Fatalf("Server forced to shutdown: %v", err)
	}

	log.Println("✅ Server exited")
}
