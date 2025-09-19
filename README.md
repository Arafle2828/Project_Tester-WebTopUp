# 🎮 GameTop - Top Up Game Website

Modern full-stack website untuk layanan top-up game online dengan teknologi terkini.

## 🚀 Tech Stack

### Frontend
- **Next.js 14** - React framework dengan App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Responsive Design** - Mobile-first approach

### Backend  
- **Go (Golang)** - High-performance backend
- **Gin Framework** - HTTP web framework
- **GORM** - Object-relational mapping
- **JWT Authentication** - Secure token-based auth
- **Rate Limiting** - API protection

### Database
- **PostgreSQL** - Primary database
- **UUID Primary Keys** - Scalable identifiers
- **Optimized Indexes** - Fast query performance
- **Views & Triggers** - Advanced database features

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

# Import schema
cd backend/migrations
psql -d gametop_db -f 001_create_schema.sql

# Optional: Import sample data
psql -d gametop_db -f sample_data.sql
```

### 3. Backend Setup
```bash
cd backend

# Copy environment template
cp .env.example .env

# Edit .env dengan konfigurasi database Anda
# DB_USER, DB_PASSWORD, DB_NAME, etc.

# Install dependencies
go mod download

# Run backend server
go run cmd/main.go
```

Backend akan berjalan di `http://localhost:8080`

### 4. Frontend Setup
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