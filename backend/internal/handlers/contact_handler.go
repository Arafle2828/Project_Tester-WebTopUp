package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

// ContactHandler handles contact related requests
type ContactHandler struct {
}

// NewContactHandler creates a new contact handler
func NewContactHandler() *ContactHandler {
	return &ContactHandler{}
}

// ContactRequest represents the request body for contact form
type ContactRequest struct {
	Name    string `json:"name" binding:"required"`
	Email   string `json:"email" binding:"required,email"`
	Subject string `json:"subject" binding:"required"`
	Message string `json:"message" binding:"required"`
}

// SendMessage handles contact form submission
func (h *ContactHandler) SendMessage(c *gin.Context) {
	var req ContactRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error":   "Bad Request",
			"message": err.Error(),
		})
		return
	}

	// Here you would implement email sending logic
	// For now, we'll just return success
	// You can integrate with services like SendGrid, AWS SES, etc.

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Message sent successfully",
		"data": gin.H{
			"name":    req.Name,
			"email":   req.Email,
			"subject": req.Subject,
		},
	})
}

// GetContact returns contact information
func (h *ContactHandler) GetContact(c *gin.Context) {
	contactInfo := gin.H{
		"email":    "support@gametopup.com",
		"phone":    "+62 123 456 7890",
		"whatsapp": "+62 123 456 7890",
		"address":  "Jakarta, Indonesia",
		"social": gin.H{
			"instagram": "@gametopup",
			"telegram":  "@gametopup_support",
			"discord":   "gametopup#1234",
		},
		"business_hours": gin.H{
			"monday_friday": "09:00 - 22:00 WIB",
			"saturday":      "09:00 - 20:00 WIB",
			"sunday":        "10:00 - 18:00 WIB",
		},
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    contactInfo,
	})
}

// GetFAQ returns frequently asked questions
func (h *ContactHandler) GetFAQ(c *gin.Context) {
	faqs := []gin.H{
		{
			"id":       1,
			"question": "Berapa lama proses top up?",
			"answer":   "Proses top up biasanya memakan waktu 1-5 menit setelah pembayaran berhasil.",
		},
		{
			"id":       2,
			"question": "Apakah data saya aman?",
			"answer":   "Ya, kami menggunakan enkripsi SSL dan tidak menyimpan data pembayaran sensitif.",
		},
		{
			"id":       3,
			"question": "Bagaimana cara cek status transaksi?",
			"answer":   "Anda dapat mengecek status transaksi melalui email konfirmasi atau WhatsApp yang kami kirimkan.",
		},
		{
			"id":       4,
			"question": "Apakah bisa refund jika terjadi kesalahan?",
			"answer":   "Refund dapat diproses jika terjadi kesalahan dari sistem kami. Hubungi customer service untuk bantuan.",
		},
		{
			"id":       5,
			"question": "Metode pembayaran apa saja yang tersedia?",
			"answer":   "Kami menerima transfer bank, e-wallet (OVO, GoPay, DANA), dan pembayaran digital lainnya.",
		},
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    faqs,
	})
}

// GetSupport returns support channels
func (h *ContactHandler) GetSupport(c *gin.Context) {
	supportChannels := []gin.H{
		{
			"type":        "whatsapp",
			"title":       "WhatsApp",
			"description": "Chat langsung dengan customer service",
			"contact":     "+62 123 456 7890",
			"available":   "24/7",
			"icon":        "whatsapp",
		},
		{
			"type":        "telegram",
			"title":       "Telegram",
			"description": "Support melalui Telegram",
			"contact":     "@gametopup_support",
			"available":   "24/7",
			"icon":        "telegram",
		},
		{
			"type":        "email",
			"title":       "Email",
			"description": "Kirim email untuk pertanyaan detail",
			"contact":     "support@gametopup.com",
			"available":   "Response dalam 1-2 jam",
			"icon":        "email",
		},
		{
			"type":        "discord",
			"title":       "Discord",
			"description": "Join server Discord untuk komunitas",
			"contact":     "gametopup#1234",
			"available":   "24/7",
			"icon":        "discord",
		},
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    supportChannels,
	})
}
