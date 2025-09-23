# Testing API Documentation

## Setup untuk Testing

### 1. Environment Setup
```bash
# Copy environment file
copy .env.example .env.local

# Edit .env.local dengan konfigurasi yang sesuai
```

### 2. Backend Setup
```bash
cd backend
go run cmd/main.go
```
Server akan berjalan di: http://localhost:8080

### 3. Frontend Setup
```bash
cd frontend
npm run dev
```
Frontend akan berjalan di: http://localhost:3000

## API Endpoints untuk Testing

### 1. Health Check
```
GET http://localhost:8080/api/v1/health
```

### 2. Filter Options
```
GET http://localhost:8080/api/v1/games/filter-options
```

### 3. Game Search
```
GET http://localhost:8080/api/v1/games/search?query=mobile&category=MOBA&page=1&limit=12
```

### 4. Game Suggestions
```
GET http://localhost:8080/api/v1/games/suggestions?q=mobile
```

## Testing dengan Frontend

### 1. Search Feature
- Buka http://localhost:3000
- Scroll ke section "Games"
- Coba search dengan keyword seperti "Mobile", "Legends"
- Pastikan autocomplete muncul setelah mengetik 3 karakter

### 2. Filter Feature
- Gunakan filter panel di sebelah kiri
- Pilih category, publisher, price range
- Pastikan hasil filter sesuai

### 3. Pagination
- Coba navigasi antar halaman
- Pastikan data ter-load dengan benar

## Expected API Response Format

### Search Response
```json
{
  "success": true,
  "data": {
    "games": [
      {
        "id": "uuid",
        "name": "Mobile Legends",
        "category": "MOBA",
        "publisher": "Moonton",
        "description": "Game description",
        "image": "image_url",
        "popularity_score": 95,
        "created_at": "2024-01-01T00:00:00Z",
        "updated_at": "2024-01-01T00:00:00Z"
      }
    ],
    "total": 100,
    "page": 1,
    "limit": 12,
    "totalPages": 9
  },
  "message": "Games retrieved successfully"
}
```

### Filter Options Response
```json
{
  "success": true,
  "data": {
    "categories": ["MOBA", "RPG", "FPS", "Battle Royale"],
    "publishers": ["Moonton", "Riot Games", "Garena"],
    "priceRange": {
      "min": 5000,
      "max": 1000000
    },
    "sortOptions": [
      {
        "value": "name",
        "label": "Name"
      },
      {
        "value": "popularity",
        "label": "Popularity"
      }
    ]
  }
}
```

### Suggestions Response
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Mobile Legends",
      "category": "MOBA",
      "image": "image_url"
    }
  ]
}
```

## Troubleshooting

### 1. 404 Errors
- Pastikan backend server berjalan di port 8080
- Pastikan Next.js rewrites sudah dikonfigurasi dengan benar
- Check next.config.js untuk proxy configuration

### 2. CORS Errors
- Pastikan backend menggunakan middleware CORS
- Check apakah origin frontend sudah diallow

### 3. Database Connection
- Pastikan PostgreSQL berjalan
- Check connection string di backend configuration
- Jalankan migrations jika belum

### 4. No Data Returned
- Pastikan sample data sudah di-insert ke database
- Check log backend untuk error
- Verify API endpoints dengan curl atau Postman

## Sample cURL Commands

### Search Games
```bash
curl "http://localhost:8080/api/v1/games/search?query=mobile&page=1&limit=5"
```

### Get Filter Options
```bash
curl "http://localhost:8080/api/v1/games/filter-options"
```

### Get Suggestions
```bash
curl "http://localhost:8080/api/v1/games/suggestions?q=mobile"
```