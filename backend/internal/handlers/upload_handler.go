package handlers

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

// UploadHandler handles file upload requests
type UploadHandler struct {
	uploadPath string
}

// NewUploadHandler creates a new upload handler
func NewUploadHandler(uploadPath string) *UploadHandler {
	// Create upload directory if it doesn't exist
	if err := os.MkdirAll(uploadPath, 0755); err != nil {
		panic(fmt.Sprintf("Failed to create upload directory: %v", err))
	}

	return &UploadHandler{
		uploadPath: uploadPath,
	}
}

// UploadImage handles image upload for games
func (h *UploadHandler) UploadImage(c *gin.Context) {
	// Parse multipart form
	err := c.Request.ParseMultipartForm(10 << 20) // 10MB max
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "File too large or invalid form data",
		})
		return
	}

	// Get file from form
	file, handler, err := c.Request.FormFile("image")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "No image file provided",
		})
		return
	}
	defer file.Close()

	// Validate file type
	if !isValidImageType(handler.Filename) {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid file type. Only JPG, JPEG, PNG, GIF, and WEBP are allowed",
		})
		return
	}

	// Validate file size (max 5MB)
	if handler.Size > 5*1024*1024 {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "File size too large. Maximum 5MB allowed",
		})
		return
	}

	// Generate unique filename
	ext := filepath.Ext(handler.Filename)
	filename := fmt.Sprintf("%s_%d%s", uuid.New().String(), time.Now().Unix(), ext)

	// Create subdirectory for games
	gameImagesPath := filepath.Join(h.uploadPath, "games")
	if err := os.MkdirAll(gameImagesPath, 0755); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to create directory",
		})
		return
	}

	// Full file path
	filePath := filepath.Join(gameImagesPath, filename)

	// Create the file
	dst, err := os.Create(filePath)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to create file",
		})
		return
	}
	defer dst.Close()

	// Copy file content
	if _, err := io.Copy(dst, file); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to save file",
		})
		return
	}

	// Return file info
	fileURL := fmt.Sprintf("/uploads/games/%s", filename)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": gin.H{
			"filename":      filename,
			"original_name": handler.Filename,
			"size":          handler.Size,
			"url":           fileURL,
			"full_url":      fmt.Sprintf("http://localhost:8080%s", fileURL),
		},
		"message": "Image uploaded successfully",
	})
}

// UploadMultipleImages handles multiple image upload
func (h *UploadHandler) UploadMultipleImages(c *gin.Context) {
	// Parse multipart form
	err := c.Request.ParseMultipartForm(50 << 20) // 50MB max for multiple files
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Files too large or invalid form data",
		})
		return
	}

	files := c.Request.MultipartForm.File["images"]
	if len(files) == 0 {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "No image files provided",
		})
		return
	}

	var uploadedFiles []gin.H
	var errors []string

	for _, fileHeader := range files {
		file, err := fileHeader.Open()
		if err != nil {
			errors = append(errors, fmt.Sprintf("Failed to open %s", fileHeader.Filename))
			continue
		}

		// Validate file
		if !isValidImageType(fileHeader.Filename) {
			errors = append(errors, fmt.Sprintf("Invalid file type: %s", fileHeader.Filename))
			file.Close()
			continue
		}

		if fileHeader.Size > 5*1024*1024 {
			errors = append(errors, fmt.Sprintf("File too large: %s", fileHeader.Filename))
			file.Close()
			continue
		}

		// Generate filename and save
		ext := filepath.Ext(fileHeader.Filename)
		filename := fmt.Sprintf("%s_%d%s", uuid.New().String(), time.Now().Unix(), ext)

		gameImagesPath := filepath.Join(h.uploadPath, "games")
		os.MkdirAll(gameImagesPath, 0755)
		filePath := filepath.Join(gameImagesPath, filename)

		dst, err := os.Create(filePath)
		if err != nil {
			errors = append(errors, fmt.Sprintf("Failed to save %s", fileHeader.Filename))
			file.Close()
			continue
		}

		_, err = io.Copy(dst, file)
		dst.Close()
		file.Close()

		if err != nil {
			errors = append(errors, fmt.Sprintf("Failed to write %s", fileHeader.Filename))
			continue
		}

		fileURL := fmt.Sprintf("/uploads/games/%s", filename)
		uploadedFiles = append(uploadedFiles, gin.H{
			"filename":      filename,
			"original_name": fileHeader.Filename,
			"size":          fileHeader.Size,
			"url":           fileURL,
			"full_url":      fmt.Sprintf("http://localhost:8080%s", fileURL),
		})
	}

	response := gin.H{
		"success": len(uploadedFiles) > 0,
		"data":    uploadedFiles,
		"message": fmt.Sprintf("Uploaded %d out of %d files", len(uploadedFiles), len(files)),
	}

	if len(errors) > 0 {
		response["errors"] = errors
	}

	c.JSON(http.StatusOK, response)
}

// DeleteImage deletes an uploaded image
func (h *UploadHandler) DeleteImage(c *gin.Context) {
	filename := c.Param("filename")

	// Validate filename
	if strings.Contains(filename, "..") || strings.Contains(filename, "/") {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid filename",
		})
		return
	}

	filePath := filepath.Join(h.uploadPath, "games", filename)

	// Check if file exists
	if _, err := os.Stat(filePath); os.IsNotExist(err) {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Image not found",
		})
		return
	}

	// Delete file
	if err := os.Remove(filePath); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Internal Server Error",
			"message": "Failed to delete image",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Image deleted successfully",
	})
}

// isValidImageType checks if the file extension is valid for images
func isValidImageType(filename string) bool {
	ext := strings.ToLower(filepath.Ext(filename))
	validExts := []string{".jpg", ".jpeg", ".png", ".gif", ".webp"}

	for _, validExt := range validExts {
		if ext == validExt {
			return true
		}
	}

	return false
}

// GetImageInfo returns information about an uploaded image
func (h *UploadHandler) GetImageInfo(c *gin.Context) {
	filename := c.Param("filename")

	if strings.Contains(filename, "..") || strings.Contains(filename, "/") {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": "Invalid filename",
		})
		return
	}

	filePath := filepath.Join(h.uploadPath, "games", filename)

	fileInfo, err := os.Stat(filePath)
	if os.IsNotExist(err) {
		c.JSON(http.StatusNotFound, gin.H{
			"error":   "Not Found",
			"message": "Image not found",
		})
		return
	}

	fileURL := fmt.Sprintf("/uploads/games/%s", filename)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": gin.H{
			"filename":    filename,
			"size":        fileInfo.Size(),
			"url":         fileURL,
			"full_url":    fmt.Sprintf("http://localhost:8080%s", fileURL),
			"modified_at": fileInfo.ModTime(),
		},
	})
}
