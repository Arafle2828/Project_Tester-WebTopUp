# 🔍 Search & Filter Feature Documentation

## Overview
Fitur search & filter yang telah berhasil diimplementasikan untuk website GameTop, memberikan pengalaman pencarian game yang powerful dan user-friendly.

## ✨ Features Implemented

### 🎯 **Backend Features**

#### **1. Search API Endpoints**
- **`GET /api/v1/games/search`** - Advanced search with filters
  - Query parameters: `query`, `category`, `publisher`, `min_price`, `max_price`, `sort_by`, `sort_order`, `page`, `limit`
  - Response includes pagination info dan metadata
  - Full-text search pada nama dan deskripsi game

#### **2. Filter API Endpoints**
- **`GET /api/v1/games/filter-options`** - Mendapatkan semua opsi filter
  - Categories yang tersedia
  - Publishers yang tersedia
  - Price range (min/max)
  - Sort options dengan label user-friendly

#### **3. Autocomplete API**
- **`GET /api/v1/games/suggestions?q={query}`** - Game suggestions untuk autocomplete
  - Real-time suggestions saat user mengetik
  - Limit 10 results untuk performa optimal
  - Includes game info: name, slug, icon, category

#### **4. Database Optimizations**
- **New fields added to `games` table:**
  - `category` - Kategori game (moba, fps, battle-royale, rpg, strategy)
  - `publisher` - Publisher/developer game
  - `max_price` - Harga maksimal top-up
  - `popularity_score` - Skor popularitas untuk sorting

- **Search-optimized indexes:**
  - `idx_games_category` - Filter berdasarkan kategori
  - `idx_games_publisher` - Filter berdasarkan publisher
  - `idx_games_min_price` & `idx_games_max_price` - Filter harga
  - `idx_games_popularity_score` - Sort berdasarkan popularitas
  - `idx_games_name_trgm` - Full-text search pada nama game
  - `idx_games_description_trgm` - Full-text search pada deskripsi
  - `idx_games_search_composite` - Composite index untuk multiple filters

### 🎨 **Frontend Features**

#### **1. SearchBar Component** (`SearchBar.tsx`)
- **Real-time autocomplete** dengan debouncing (300ms)
- **Dropdown suggestions** dengan game info lengkap
- **Loading states** dan error handling
- **Clear search functionality**
- **Responsive design** untuk mobile & desktop
- **Keyboard navigation** support

#### **2. FilterPanel Component** (`FilterPanel.tsx`)
- **Category filters** dengan radio buttons
- **Publisher filters** dengan radio buttons  
- **Price range sliders** dengan live preview
- **Sort options** (name, price, popularity)
- **Collapsible sections** untuk mobile UX
- **Active filter indicators**
- **Clear all filters** functionality

#### **3. Pagination Component** (`Pagination.tsx`)
- **Smart page numbering** dengan ellipsis
- **Previous/Next navigation**
- **Jump to specific page**
- **Responsive design**
- **Loading states**

#### **4. Enhanced Games Component** (`Games.tsx`)
- **Integrated search & filter UI**
- **Real-time search results**
- **Loading & error states**
- **Empty state handling**
- **Results summary display**
- **Mobile-responsive filter panel**
- **Game cards with category/publisher tags**

### 🎮 **Sample Data**
Updated sample data with realistic game information:
- **8 popular games** dengan category dan publisher
- **Multiple denominations** per game
- **Realistic pricing** dan popularity scores
- **Categories**: moba, fps, battle-royale, rpg, strategy
- **Publishers**: Moonton, Garena, Tencent Games, Riot Games, miHoYo, Supercell, Activision

## 🚀 **How to Use**

### **For Users:**
1. **Search Games**: Type game name di search bar untuk instant suggestions
2. **Filter by Category**: Pilih kategori game (MOBA, FPS, Battle Royale, dll)
3. **Filter by Publisher**: Filter berdasarkan developer/publisher
4. **Price Range**: Adjust slider untuk filter berdasarkan harga
5. **Sort Results**: Sort by name, price, atau popularity
6. **Pagination**: Navigate through multiple pages of results

### **For Developers:**

#### **Backend Setup:**
```bash
# Update database schema
psql -d your_db < backend/migrations/001_create_schema.sql

# Optional: Add sample data
psql -d your_db < backend/migrations/sample_data.sql

# Run backend server
cd backend && go run cmd/main.go
```

#### **Frontend Setup:**
```bash
# Install dependencies (if not already done)
cd frontend && npm install

# Run development server
npm run dev
```

## 📊 **API Examples**

### **Search Games**
```bash
# Basic search
GET /api/v1/games/search?query=mobile&page=1&limit=12

# Advanced filtering
GET /api/v1/games/search?category=moba&publisher=Moonton&min_price=5000&max_price=100000&sort_by=popularity&sort_order=desc
```

### **Get Filter Options**
```bash
GET /api/v1/games/filter-options

Response:
{
  "success": true,
  "data": {
    "categories": ["moba", "fps", "battle-royale", "rpg", "strategy"],
    "publishers": ["Moonton", "Garena", "Tencent Games", "Riot Games"],
    "priceRange": {"min": 5000, "max": 1600000},
    "sortOptions": [
      {"value": "name", "label": "Name A-Z"},
      {"value": "price", "label": "Price Low to High"},
      {"value": "popularity", "label": "Most Popular"}
    ]
  }
}
```

### **Get Suggestions**
```bash
GET /api/v1/games/suggestions?q=mobile

Response:
{
  "success": true,
  "data": [
    {
      "id": "uuid-here",
      "name": "Mobile Legends",
      "slug": "mobile-legends",
      "icon": "/images/games/ml.png",
      "category": "moba"
    }
  ]
}
```

## 🔧 **Technical Architecture**

### **Database Layer**
- **PostgreSQL** dengan trigram extension untuk full-text search
- **Optimized indexes** untuk performa search yang cepat
- **Composite indexes** untuk multiple filter combinations

### **Backend Layer (Go)**
- **Clean architecture** dengan separation of concerns
- **Efficient pagination** dengan offset/limit
- **Input validation** dan error handling
- **CORS support** untuk frontend integration

### **Frontend Layer (React/TypeScript)**
- **State management** dengan React hooks
- **Debounced search** untuk performance
- **Responsive design** dengan Tailwind CSS
- **Type safety** dengan comprehensive TypeScript interfaces

## 🎯 **Performance Features**

### **Backend Performance**
- **Database indexes** untuk fast querying
- **Pagination** untuk mengurangi data transfer
- **Query optimization** dengan composite indexes
- **Efficient search** dengan PostgreSQL trigram

### **Frontend Performance**
- **Debounced search** (300ms delay)
- **Lazy loading** suggestions
- **Optimized re-renders** dengan React best practices
- **Responsive images** dengan error fallbacks

## 🔮 **Future Enhancements**

### **Potential Improvements:**
1. **Search Analytics** - Track popular searches
2. **Search History** - User search history
3. **Advanced Filters** - Date range, ratings, etc.
4. **Saved Searches** - Bookmark favorite searches
5. **Elasticsearch Integration** - For very large datasets
6. **Real-time Updates** - WebSocket for live updates
7. **Machine Learning** - Personalized recommendations

## 🎊 **Completed Implementation**

✅ **All 7 tasks completed successfully:**
1. ✅ Search API endpoints dengan query parameters lengkap
2. ✅ Filter API endpoints dengan all filter options
3. ✅ Search UI component dengan autocomplete
4. ✅ Filter UI components dengan responsive design
5. ✅ Integration dengan Games component
6. ✅ Database optimization dengan indexes
7. ✅ TypeScript definitions yang komprehensif

Fitur search & filter sekarang **production-ready** dan memberikan pengalaman user yang excellent! 🎮✨