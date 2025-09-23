# 🎮 GameTop - Top Up Game Website

Modern full-stack website untuk layanan top-up game online dengan fitur search & filter yang lengkap.

## ✨ Features Terbaru

### 🔍 Search & Filter System
- **Real-time Search** - Pencarian game secara real-time dengan autocomplete
- **Advanced Filtering** - Filter berdasarkan kategori, publisher, dan price range
- **Smart Suggestions** - Saran pencarian yang cerdas dan responsif
- **Pagination** - Navigasi halaman yang smooth dan efisien
- **Sort Options** - Pengurutan berdasarkan nama, popularitas, dan harga

### 🎯 Core Features
- **Game Catalog** - Daftar lengkap game dengan informasi detail
- **Top-up System** - Sistem top-up yang aman dan mudah
- **Payment Integration** - Integrasi dengan berbagai metode pembayaran
- **User Management** - Sistem manajemen pengguna yang komprehensif
- **Admin Dashboard** - Panel admin untuk mengelola transaksi

## 🚀 Tech Stack

### Frontend
- **Next.js 14** - React framework dengan App Router
- **TypeScript** - Type-safe JavaScript  
- **Tailwind CSS** - Utility-first CSS framework
- **Responsive Design** - Mobile-first approach
- **API Integration** - Centralized API utility functions

### Backend  
- **Go (Golang)** - High-performance backend
- **Gin Framework** - HTTP web framework
- **GORM** - Object-relational mapping
- **JWT Authentication** - Secure token-based auth
- **Rate Limiting** - API protection
- **CORS Middleware** - Cross-origin request handling

### Database
- **PostgreSQL** - Primary database dengan full-text search
- **Trigram Extension** - Advanced text search capabilities
- **Optimized Indexes** - Fast query performance untuk search
- **UUID Primary Keys** - Scalable identifiers

## 📁 Project Structure

```
Project_Website-TopUpGame/
├── frontend/                 # Next.js aplikasi
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/      # React components  
│   │   ├── types/           # TypeScript definitions
│   │   └── utils/           # Utility functions
│   ├── public/              # Static assets
│   └── package.json         # Dependencies
│
├── backend/                 # Go aplikasi
│   ├── cmd/                 # Application entry points
│   ├── internal/            # Private application code
│   │   ├── config/          # Configuration
│   │   ├── database/        # Database connection
│   │   ├── handlers/        # HTTP handlers
│   │   ├── middleware/      # HTTP middleware
│   │   └── models/          # Data models
│   ├── migrations/          # Database migrations
│   ├── pkg/                 # Public library code
│   └── go.mod               # Go modules
│
└── .gitignore               # Git ignore rules
```

## ⚡ Quick Start

### Prerequisites
- **Node.js** 18+ dan npm/yarn
- **Go** 1.21+
- **PostgreSQL** 12+

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd Project_Website-TopUpGame
```

### 2. Database Setup
```bash
# Buat database PostgreSQL
createdb gametop_db

# Import schema dan sample data
cd backend/migrations
psql -d gametop_db -f 001_create_schema.sql
psql -d gametop_db -f sample_data.sql
```

### 3. Environment Setup
```bash
# Frontend environment
cd frontend
copy .env.example .env.local
# Edit .env.local sesuai konfigurasi Anda

# Backend akan menggunakan default config atau environment variables
```

### 4. Install Dependencies
```bash
# Frontend dependencies  
cd frontend
npm install

# Backend dependencies
cd ../backend
go mod download
```

### 5. Start Development Servers

#### Option A: Manual Start
```bash
# Terminal 1 - Backend
cd backend
go run cmd/main.go

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

#### Option B: Automated Start (Windows)
```bash
# Menggunakan batch script
start-dev.bat

# Atau PowerShell script
.\start-dev.ps1
```

### 6. Access Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **API Docs**: http://localhost:8080/api/v1/health

## 🔍 Search & Filter Features

### Testing Search Functionality

1. **Real-time Search**
   - Buka http://localhost:3000
   - Scroll ke section "Games"
   - Ketik minimal 3 karakter untuk melihat autocomplete
   - Coba keyword: "Mobile", "Legends", "PUBG"

2. **Advanced Filtering**
   - Gunakan filter panel di sebelah kiri
   - Filter berdasarkan:
     - Category (MOBA, RPG, FPS, etc.)
     - Publisher (Moonton, Riot Games, etc.)
     - Price Range (slider)
   - Kombinasikan multiple filters

3. **Pagination & Sorting**
   - Navigasi antar halaman hasil
   - Sort berdasarkan nama atau popularitas
   - Lihat total hasil dan info pagination

### API Endpoints untuk Testing

```bash
# Health Check
curl http://localhost:8080/api/v1/health

# Search Games
curl "http://localhost:8080/api/v1/games/search?query=mobile&page=1&limit=12"

# Get Filter Options
curl http://localhost:8080/api/v1/games/filter-options

# Get Suggestions
curl "http://localhost:8080/api/v1/games/suggestions?q=mobile"
```

## 🛠️ Development

### File Structure untuk Search & Filter

```
frontend/src/
├── components/
│   ├── SearchBar.tsx       # Real-time search dengan autocomplete
│   ├── FilterPanel.tsx     # Advanced filtering interface  
│   ├── Pagination.tsx      # Navigation pagination
│   └── Games.tsx           # Main game display dengan integrasi
├── utils/
│   └── api.ts              # Centralized API functions
└── types/
    └── index.ts            # TypeScript definitions

backend/internal/
├── handlers/
│   └── game_handler.go     # Search, filter, suggestions endpoints
├── models/
│   └── models.go           # Enhanced Game model
└── database/
    └── database.go         # PostgreSQL dengan trigram search
```

### Key Components

1. **SearchBar Component**
   - Debounced search (300ms)
   - Real-time autocomplete
   - Keyboard navigation support
   - Mobile responsive design

2. **FilterPanel Component**
   - Category selection
   - Publisher filtering
   - Price range slider
   - Sort options
   - Collapsible sections

3. **API Integration**
   - Centralized API utilities
   - Error handling
   - Environment-based URLs
   - TypeScript support

## 🐛 Troubleshooting

### Common Issues

#### 1. API 404 Errors
```bash
# Pastikan backend server berjalan
cd backend && go run cmd/main.go

# Check API endpoint
curl http://localhost:8080/api/v1/health
```

#### 2. Frontend Not Loading Data
```bash
# Restart Next.js dev server untuk apply config changes
cd frontend
npm run dev
```

#### 3. Database Connection Issues
```sql
-- Check database exists
\l

-- Check tables created
\dt

-- Verify sample data
SELECT COUNT(*) FROM games;
```

#### 4. Port Conflicts
- Backend default: port 8080
- Frontend default: port 3000
- PostgreSQL default: port 5432

#### 5. CORS Issues
Backend sudah dikonfigurasi dengan CORS middleware. Jika masih ada masalah:
```go
// Pastikan origin frontend sudah diallow di middleware/middleware.go
config.AllowOrigins = []string{"http://localhost:3000"}
```

### Debug Mode

#### Enable Detailed Logging
```bash
# Backend dengan debug logs
cd backend
GIN_MODE=debug go run cmd/main.go

# Frontend dengan detailed errors
cd frontend  
npm run dev
```

#### Database Query Debugging
```go
// Di database/database.go, enable GORM logger:
db.Logger = logger.Default.LogMode(logger.Info)
```

## 📚 API Documentation

Untuk dokumentasi API lengkap, lihat file `API_TESTING.md`
```bash
cd frontend

# Install dependencies
npm install
# atau
yarn install

# Run development server
npm run dev
# atau
yarn dev
```

Frontend akan berjalan di `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

Backend menggunakan file `.env` untuk konfigurasi. Copy dari `.env.example`:

```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=gametop_db

# Security
JWT_SECRET=your-jwt-secret-key
API_KEY=your-api-key

# External Services
MIDTRANS_SERVER_KEY=your-midtrans-key
SMTP_HOST=your-smtp-host
```

## 🗄️ Database Schema

Database terdiri dari:

### Tables
- **games** - Data game yang tersedia
- **denominations** - Nominal top-up per game
- **payment_methods** - Metode pembayaran
- **transactions** - Data transaksi user  
- **transaction_logs** - Log status transaksi

### Views
- **v_games_with_denominations** - Games dengan info denomination
- **v_transaction_summary** - Summary transaksi lengkap
- **v_admin_dashboard_stats** - Statistik admin dashboard
- **v_monthly_revenue** - Laporan revenue bulanan
- **v_popular_games** - Games populer

## 📡 API Endpoints

### Public Endpoints
- `GET /api/games` - List semua games
- `GET /api/games/:id/denominations` - Denominations per game
- `GET /api/payment-methods` - Payment methods
- `POST /api/contact` - Contact form
- `POST /api/topup` - Submit top-up request

### Admin Endpoints (Requires JWT)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/transactions` - All transactions
- `PUT /api/admin/transactions/:id` - Update transaction

## 🚦 Development

### Backend Development
```bash
cd backend

# Run with hot reload (install Air)
go install github.com/cosmtrek/air@latest
air

# Run tests
go test ./...

# Build for production
go build -o bin/server cmd/main.go
```

### Frontend Development
```bash
cd frontend

# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 🔒 Security Features

- **JWT Authentication** untuk admin endpoints
- **Rate Limiting** untuk API protection
- **CORS Configuration** untuk cross-origin requests
- **Input Validation** pada semua endpoints
- **SQL Injection Protection** dengan GORM
- **Environment-based Configuration**

## 📦 Deployment

### Production Build

**Backend:**
```bash
cd backend
go build -o bin/server cmd/main.go
```

**Frontend:**
```bash
cd frontend
npm run build
```

### Environment Setup
1. Set `GIN_MODE=release` untuk production
2. Update `ALLOWED_ORIGINS` dengan domain production
3. Use strong `JWT_SECRET`
4. Configure PostgreSQL dengan SSL
5. Set proper CORS origins

## 🤝 Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Create Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

Jika ada pertanyaan atau masalah:
1. Check dokumentasi di `backend/migrations/README.md`
2. Review environment configuration
3. Check logs untuk error details
4. Create issue di repository

---

**Happy Coding!** 🎯