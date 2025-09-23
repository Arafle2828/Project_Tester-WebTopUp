# 🖼️ Image Upload Guide - GameTop

## 📋 Overview
Panduan lengkap untuk menginput gambar game di website GameTop dengan berbagai metode upload yang tersedia.

## 🚀 Cara Upload Gambar Game

### 1. **Via Admin Panel (Recommended)**

#### Access Admin Panel:
```
URL: http://localhost:3000/admin
```

#### Steps:
1. **Buka halaman admin** di browser
2. **Fill form game details**:
   - Game Name (required)
   - Category (required) 
   - Publisher (required)
   - Description
   - Price range
   - Popularity score

3. **Upload Image**:
   - **Drag & Drop**: Seret gambar ke area upload
   - **Click to Browse**: Klik area upload untuk pilih file
   - **Format Support**: JPG, JPEG, PNG, GIF, WEBP
   - **Max Size**: 5MB per file
   - **Auto Preview**: Gambar akan ditampilkan setelah upload

4. **Submit**: Klik "Create Game" untuk save

### 2. **Via API Upload (Direct)**

#### Single Image Upload:
```bash
# Upload single image
curl -X POST \
  http://localhost:8080/api/v1/upload/image \
  -H "Content-Type: multipart/form-data" \
  -F "image=@/path/to/game-image.jpg"
```

#### Multiple Images Upload:
```bash
# Upload multiple images
curl -X POST \
  http://localhost:8080/api/v1/upload/images \
  -H "Content-Type: multipart/form-data" \
  -F "images=@/path/to/image1.jpg" \
  -F "images=@/path/to/image2.png"
```

### 3. **Via URL Input (Alternative)**

Jika sudah punya gambar online, bisa input URL langsung:
```json
{
  "name": "Mobile Legends",
  "icon": "https://example.com/mobile-legends.jpg",
  "category": "MOBA",
  "publisher": "Moonton"
}
```

## 📁 File Structure

### Backend Upload Directory:
```
backend/
├── uploads/
│   └── games/
│       ├── .gitkeep
│       ├── uuid1_timestamp.jpg
│       ├── uuid2_timestamp.png
│       └── ...
```

### Frontend Access:
```
http://localhost:8080/uploads/games/filename.jpg
```

## 🔧 API Endpoints

### Upload Endpoints:
```
POST /api/v1/upload/image          # Single image upload
POST /api/v1/upload/images         # Multiple images upload
GET  /api/v1/upload/image/:filename # Get image info
DELETE /api/v1/upload/image/:filename # Delete image
```

### Game Management:
```
POST /api/v1/games                 # Create game with image
PUT  /api/v1/games/:id            # Update game
GET  /api/v1/games                # List all games
```

## 📝 Example Usage

### 1. **HTML Form Upload:**
```html
<form action="http://localhost:8080/api/v1/upload/image" method="post" enctype="multipart/form-data">
  <input type="file" name="image" accept="image/*" required>
  <button type="submit">Upload</button>
</form>
```

### 2. **JavaScript Fetch:**
```javascript
const formData = new FormData();
formData.append('image', fileInput.files[0]);

fetch('http://localhost:8080/api/v1/upload/image', {
  method: 'POST',
  body: formData
})
.then(response => response.json())
.then(data => {
  console.log('Upload success:', data.data.url);
});
```

### 3. **React Component:**
```jsx
import ImageUpload from '@/components/ImageUpload';

function GameAdmin() {
  const handleUpload = (files) => {
    console.log('Uploaded files:', files);
    // Use files[0].url for game icon
  };

  return (
    <ImageUpload 
      onUploadSuccess={handleUpload}
      multiple={false}
      maxSize={5}
    />
  );
}
```

## ✅ Upload Response Format

### Success Response:
```json
{
  "success": true,
  "data": {
    "filename": "uuid_timestamp.jpg",
    "original_name": "mobile-legends.jpg",
    "size": 245760,
    "url": "/uploads/games/uuid_timestamp.jpg",
    "full_url": "http://localhost:8080/uploads/games/uuid_timestamp.jpg"
  },
  "message": "Image uploaded successfully"
}
```

### Error Response:
```json
{
  "error": "Bad Request",
  "message": "File size too large. Maximum 5MB allowed"
}
```

## 🎯 Best Practices

### Image Requirements:
- **Resolution**: Minimal 300x300px, optimal 512x512px
- **Format**: PNG dengan background transparan (recommended)
- **Size**: Max 5MB per file
- **Naming**: Gunakan nama yang descriptive

### SEO Optimized:
- Gunakan nama file yang relevan
- Alt text akan auto-generate dari game name
- Optimized file size untuk fast loading

### Security:
- File type validation (hanya image)
- File size limits (max 5MB)
- Unique filename generation (prevent conflicts)
- Safe directory structure

## 🛠️ Development Setup

### 1. **Start Backend:**
```bash
cd backend
go run cmd/main.go
```

### 2. **Start Frontend:**
```bash
cd frontend
npm run dev
```

### 3. **Access Admin:**
```
http://localhost:3000/admin
```

## 🔍 Testing Upload

### 1. **Test Single Upload:**
```bash
curl -X POST \
  http://localhost:8080/api/v1/upload/image \
  -F "image=@test-image.jpg" \
  | jq .
```

### 2. **Test via Admin Panel:**
- Buka http://localhost:3000/admin
- Fill form game baru
- Upload gambar via drag & drop
- Submit form

### 3. **Verify Upload:**
```bash
# Check uploaded files
ls -la backend/uploads/games/

# Test access via URL
curl http://localhost:8080/uploads/games/filename.jpg
```

## 🎮 Sample Game Data

### Popular Games untuk Testing:
```json
[
  {
    "name": "Mobile Legends",
    "category": "MOBA",
    "publisher": "Moonton",
    "description": "5v5 MOBA game with epic battles"
  },
  {
    "name": "PUBG Mobile",
    "category": "Battle Royale", 
    "publisher": "PUBG Corporation",
    "description": "Battle royale survival game"
  },
  {
    "name": "Free Fire",
    "category": "Battle Royale",
    "publisher": "Garena",
    "description": "Fast-paced battle royale game"
  }
]
```

## 🚨 Troubleshooting

### Common Issues:

1. **Upload Failed - File Too Large**
   - Solution: Compress image or use smaller file
   - Check: Max 5MB per file

2. **Invalid File Type**
   - Solution: Use JPG, PNG, GIF, WEBP only
   - Check: File extension validation

3. **Permission Denied**
   - Solution: Check uploads directory permissions
   - Check: `chmod 755 backend/uploads/`

4. **Image Not Displaying**
   - Solution: Check backend static file serving
   - Check: `router.Static("/uploads", "./uploads")`

Ready untuk upload gambar game! 🎮✨