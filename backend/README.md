# GameTop Backend

A Go backend API for a game top-up website built with Gin framework.

## Features

- 🎮 Game management (CRUD operations)
- 💰 Top-up transaction processing
- 💳 Multiple payment methods support
- 📞 Contact and support endpoints
- 👨‍💼 Admin dashboard and management
- 🔐 JWT authentication
- 🛡️ Rate limiting and security middleware
- 📊 Database with GORM (PostgreSQL/MySQL)
- 🌐 CORS configuration
- 📝 Comprehensive logging

## Tech Stack

- **Framework**: Gin (Go web framework)
- **Database**: PostgreSQL/MySQL with GORM
- **Authentication**: JWT
- **Configuration**: Environment variables with godotenv
- **Security**: Rate limiting, CORS, security headers
- **Architecture**: Clean architecture pattern

## Project Structure

```
backend/
├── cmd/
│   └── main.go                 # Application entry point
├── internal/
│   ├── config/
│   │   └── config.go          # Configuration management
│   ├── database/
│   │   └── database.go        # Database connection and migrations
│   ├── handlers/
│   │   ├── game_handler.go    # Game-related endpoints
│   │   ├── topup_handler.go   # Top-up transaction endpoints
│   │   ├── payment_handler.go # Payment method endpoints
│   │   ├── contact_handler.go # Contact form endpoints
│   │   └── general_handler.go # Health check and admin dashboard
│   ├── middleware/
│   │   └── middleware.go      # Custom middleware functions
│   └── models/
│       └── models.go          # Database models
├── migrations/                 # Database migration files
├── pkg/                       # Public packages (if any)
├── bin/                       # Compiled binaries
├── .env.example              # Environment variables example
├── .env                      # Environment variables (created from example)
├── go.mod                    # Go module dependencies
└── README.md                 # This file
```

## API Endpoints

### Public Endpoints

#### Health Check
- `GET /api/v1/health` - API health check

#### Games
- `GET /api/v1/games` - Get all active games
- `GET /api/v1/games/:id` - Get specific game
- `GET /api/v1/games/:id/denominations` - Get game denominations

#### Top-up
- `POST /api/v1/topup` - Create new top-up transaction
- `GET /api/v1/topup/:id` - Get transaction details
- `GET /api/v1/topup/:id/status` - Get transaction status
- `POST /api/v1/topup/:id/verify` - Verify transaction

#### Payment
- `GET /api/v1/payments/methods` - Get all payment methods
- `GET /api/v1/payments/methods/:id` - Get specific payment method
- `GET /api/v1/payments/methods/type/:type` - Get payment methods by type
- `POST /api/v1/payments/callback` - Payment gateway callback

#### Contact
- `POST /api/v1/contact/send` - Send contact message
- `GET /api/v1/contact/info` - Get contact information
- `GET /api/v1/contact/faq` - Get FAQ
- `GET /api/v1/contact/support` - Get support channels

### Admin Endpoints (Protected)

#### Admin Dashboard
- `GET /api/v1/admin/dashboard` - Get dashboard data

#### Game Management
- `POST /api/v1/admin/games` - Create new game
- `PUT /api/v1/admin/games/:id` - Update game
- `DELETE /api/v1/admin/games/:id` - Delete game

#### Denomination Management
- `POST /api/v1/admin/games/:id/denominations` - Create denomination
- `PUT /api/v1/admin/denominations/:id` - Update denomination
- `DELETE /api/v1/admin/denominations/:id` - Delete denomination

#### Payment Method Management
- `POST /api/v1/admin/payment-methods` - Create payment method
- `PUT /api/v1/admin/payment-methods/:id` - Update payment method
- `DELETE /api/v1/admin/payment-methods/:id` - Delete payment method

#### Transaction Management
- `GET /api/v1/admin/transactions` - Get all transactions
- `PUT /api/v1/admin/transactions/:id/status` - Update transaction status

## Quick Start

### Prerequisites

- Go 1.21 or higher
- PostgreSQL or MySQL database
- Git

### Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   go mod tidy
   ```

3. **Setup environment variables**
   ```bash
   copy .env.example .env
   ```
   Edit `.env` file with your database credentials and other configurations.

4. **Setup database**
   Create a database with the name specified in your `.env` file:
   ```sql
   -- For PostgreSQL
   CREATE DATABASE gametop_db;
   
   -- For MySQL
   CREATE DATABASE gametop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

5. **Build the application**
   ```bash
   go build -o bin/server.exe cmd/main.go
   ```

6. **Run the server**
   ```bash
   ./bin/server.exe
   ```

The API will be available at `http://localhost:8080`

### Development

For development with auto-reload, you can use `air`:

```bash
# Install air
go install github.com/cosmtrek/air@latest

# Run with auto-reload
air
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `8080` |
| `GIN_MODE` | Gin mode (debug/release) | `debug` |
| `ENVIRONMENT` | Environment (development/production) | `development` |
| `DB_HOST` | Database host | `localhost` |
| `DB_PORT` | Database port | `5432` |
| `DB_USER` | Database username | `postgres` |
| `DB_PASSWORD` | Database password | `password` |
| `DB_NAME` | Database name | `gametop_db` |
| `JWT_SECRET` | JWT secret key | Required |
| `RATE_LIMIT_PER_MINUTE` | API rate limit | `100` |

## Database Schema

The application uses the following main entities:

- **Games**: Available games for top-up
- **Denominations**: Top-up amounts for each game
- **PaymentMethods**: Available payment options
- **Transactions**: Top-up transactions
- **TransactionLogs**: Transaction status history

## Security Features

- JWT authentication for admin endpoints
- Rate limiting (100 requests per minute by default)
- CORS configuration
- Security headers
- Input validation
- SQL injection protection via GORM

## Deployment

### Using Docker (Optional)

Create a `Dockerfile`:

```dockerfile
FROM golang:1.21-alpine AS builder
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN go build -o main cmd/main.go

FROM alpine:latest
RUN apk --no-cache add ca-certificates
WORKDIR /root/
COPY --from=builder /app/main .
COPY --from=builder /app/.env .
CMD ["./main"]
```

Build and run:
```bash
docker build -t gametop-backend .
docker run -p 8080:8080 gametop-backend
```

### Production Deployment

1. Set `GIN_MODE=release` in production
2. Use strong JWT secret
3. Configure proper database credentials
4. Set up reverse proxy (Nginx)
5. Enable HTTPS
6. Configure proper CORS origins
7. Set up monitoring and logging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.