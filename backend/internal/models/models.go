package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// Game represents a game that supports top-up
type Game struct {
	ID              uuid.UUID `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	Name            string    `json:"name" gorm:"not null;unique"`
	Slug            string    `json:"slug" gorm:"not null;unique"`
	Description     string    `json:"description"`
	Icon            string    `json:"icon"`
	Category        string    `json:"category" gorm:"not null;default:'action'"`
	Publisher       string    `json:"publisher"`
	MinPrice        int       `json:"min_price" gorm:"not null"`
	MaxPrice        int       `json:"max_price" gorm:"default:0"`
	PopularityScore int       `json:"popularity_score" gorm:"default:0"`
	IsActive        bool      `json:"is_active" gorm:"default:true"`
	CreatedAt       time.Time `json:"created_at"`
	UpdatedAt       time.Time `json:"updated_at"`

	// Relationships
	Denominations []Denomination `json:"denominations" gorm:"foreignKey:GameID"`
}

// Denomination represents the available top-up amounts for a game
type Denomination struct {
	ID        uuid.UUID `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	GameID    uuid.UUID `json:"game_id" gorm:"type:uuid;not null"`
	Value     int       `json:"value" gorm:"not null"`
	Price     int       `json:"price" gorm:"not null"`
	Label     string    `json:"label" gorm:"not null"`
	IsActive  bool      `json:"is_active" gorm:"default:true"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`

	// Relationships
	Game Game `json:"game" gorm:"constraint:OnUpdate:CASCADE,OnDelete:CASCADE;"`
}

// SearchFilters represents search and filter parameters
type SearchFilters struct {
	Query     string `json:"query" form:"query"`
	Category  string `json:"category" form:"category"`
	Publisher string `json:"publisher" form:"publisher"`
	MinPrice  int    `json:"min_price" form:"min_price"`
	MaxPrice  int    `json:"max_price" form:"max_price"`
	SortBy    string `json:"sort_by" form:"sort_by"`       // name, price, popularity
	SortOrder string `json:"sort_order" form:"sort_order"` // asc, desc
	Page      int    `json:"page" form:"page"`
	Limit     int    `json:"limit" form:"limit"`
}

// SearchResponse represents the response for search API
type SearchResponse struct {
	Games       []Game `json:"games"`
	Total       int64  `json:"total"`
	Page        int    `json:"page"`
	Limit       int    `json:"limit"`
	TotalPages  int    `json:"total_pages"`
	HasNext     bool   `json:"has_next"`
	HasPrevious bool   `json:"has_previous"`
}

// FilterOptions represents available filter options
type FilterOptions struct {
	Categories  []string       `json:"categories"`
	Publishers  []string       `json:"publishers"`
	PriceRange  map[string]int `json:"price_range"`
	SortOptions []SortOption   `json:"sort_options"`
}

// SortOption represents a sorting option
type SortOption struct {
	Value string `json:"value"`
	Label string `json:"label"`
}

// PaymentMethod represents available payment methods
type PaymentMethod struct {
	ID          uuid.UUID `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	Name        string    `json:"name" gorm:"not null;unique"`
	Type        string    `json:"type" gorm:"not null"` // bank, ewallet, virtual_account, etc.
	Description string    `json:"description"`
	Icon        string    `json:"icon"`
	AdminFee    int       `json:"admin_fee" gorm:"default:0"`
	IsActive    bool      `json:"is_active" gorm:"default:true"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

// Transaction represents a top-up transaction
type Transaction struct {
	ID              uuid.UUID `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	GameID          uuid.UUID `json:"game_id" gorm:"type:uuid;not null"`
	DenominationID  uuid.UUID `json:"denomination_id" gorm:"type:uuid;not null"`
	PaymentMethodID uuid.UUID `json:"payment_method_id" gorm:"type:uuid;not null"`

	// Customer info
	CustomerGameID string `json:"customer_game_id" gorm:"not null"`
	CustomerEmail  string `json:"customer_email"`
	CustomerPhone  string `json:"customer_phone"`

	// Transaction details
	Amount        int    `json:"amount" gorm:"not null"`
	Currency      string `json:"currency" gorm:"default:'IDR'"`
	Status        string `json:"status" gorm:"default:'pending'"`         // pending, processing, success, failed, cancelled
	PaymentStatus string `json:"payment_status" gorm:"default:'pending'"` // pending, paid, failed, refunded

	// External references
	PaymentID     string     `json:"payment_id"` // External payment provider ID
	PaymentURL    string     `json:"payment_url"`
	PaymentExpiry *time.Time `json:"payment_expiry"`

	// Timestamps
	CreatedAt   time.Time  `json:"created_at"`
	UpdatedAt   time.Time  `json:"updated_at"`
	CompletedAt *time.Time `json:"completed_at"`

	// Relationships
	Game          Game             `json:"game" gorm:"constraint:OnUpdate:CASCADE,OnDelete:RESTRICT;"`
	Denomination  Denomination     `json:"denomination" gorm:"constraint:OnUpdate:CASCADE,OnDelete:RESTRICT;"`
	PaymentMethod PaymentMethod    `json:"payment_method" gorm:"constraint:OnUpdate:CASCADE,OnDelete:RESTRICT;"`
	Logs          []TransactionLog `json:"logs" gorm:"foreignKey:TransactionID"`
}

// TransactionLog represents logs for transaction status changes
type TransactionLog struct {
	ID            uuid.UUID `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	TransactionID uuid.UUID `json:"transaction_id" gorm:"type:uuid;not null"`
	Status        string    `json:"status" gorm:"not null"`
	Message       string    `json:"message"`
	CreatedAt     time.Time `json:"created_at"`

	// Relationships
	Transaction Transaction `json:"transaction" gorm:"constraint:OnUpdate:CASCADE,OnDelete:CASCADE;"`
}

// ContactMessage represents contact form submissions
type ContactMessage struct {
	ID        uuid.UUID `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	Name      string    `json:"name" gorm:"not null"`
	Email     string    `json:"email" gorm:"not null"`
	Message   string    `json:"message" gorm:"not null"`
	Status    string    `json:"status" gorm:"default:'unread'"` // unread, read, replied
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

// User represents admin users
type User struct {
	ID        uuid.UUID  `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	Username  string     `json:"username" gorm:"not null;unique"`
	Email     string     `json:"email" gorm:"not null;unique"`
	Password  string     `json:"-" gorm:"not null"`           // Password hash, excluded from JSON
	Role      string     `json:"role" gorm:"default:'admin'"` // admin, superadmin
	IsActive  bool       `json:"is_active" gorm:"default:true"`
	LastLogin *time.Time `json:"last_login"`
	CreatedAt time.Time  `json:"created_at"`
	UpdatedAt time.Time  `json:"updated_at"`
}

// BeforeCreate is a GORM hook that runs before creating a record
func (g *Game) BeforeCreate(tx *gorm.DB) error {
	if g.ID == uuid.Nil {
		g.ID = uuid.New()
	}
	return nil
}

func (d *Denomination) BeforeCreate(tx *gorm.DB) error {
	if d.ID == uuid.Nil {
		d.ID = uuid.New()
	}
	return nil
}

func (p *PaymentMethod) BeforeCreate(tx *gorm.DB) error {
	if p.ID == uuid.Nil {
		p.ID = uuid.New()
	}
	return nil
}

func (t *Transaction) BeforeCreate(tx *gorm.DB) error {
	if t.ID == uuid.Nil {
		t.ID = uuid.New()
	}
	return nil
}

func (tl *TransactionLog) BeforeCreate(tx *gorm.DB) error {
	if tl.ID == uuid.Nil {
		tl.ID = uuid.New()
	}
	return nil
}

func (c *ContactMessage) BeforeCreate(tx *gorm.DB) error {
	if c.ID == uuid.Nil {
		c.ID = uuid.New()
	}
	return nil
}

func (u *User) BeforeCreate(tx *gorm.DB) error {
	if u.ID == uuid.Nil {
		u.ID = uuid.New()
	}
	return nil
}
