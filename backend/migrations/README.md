# GameTop PostgreSQL Database Setup

## Prerequisites

1. **PostgreSQL Server** (versi 12 atau lebih baru)
2. **PostgreSQL Client** (psql, pgAdmin, atau DBeaver)

## Quick Setup

### 1. Buat Database

```sql
-- Login sebagai postgres user
psql -U postgres -h localhost

-- Buat database
CREATE DATABASE gametop_db;

-- Buat user aplikasi (optional)
CREATE USER gametop_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE gametop_db TO gametop_user;

-- Keluar
\q
```

### 2. Import Schema

```bash
# Import schema ke database
psql -U postgres -d gametop_db -h localhost -f 001_create_schema.sql

# Atau jika menggunakan user custom
psql -U gametop_user -d gametop_db -h localhost -f 001_create_schema.sql
```

### 3. Verifikasi

```sql
-- Login ke database
psql -U postgres -d gametop_db -h localhost

-- Cek tables
\dt

-- Cek views
\dv

-- Test schema
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
```

## Database Schema

### Tables:
- **games** - Data game yang tersedia
- **denominations** - Nominal top-up per game  
- **payment_methods** - Metode pembayaran
- **transactions** - Data transaksi user
- **transaction_logs** - Log status transaksi

### Views:
- **v_games_with_denominations** - Games dengan info denomination
- **v_transaction_summary** - Summary transaksi lengkap
- **v_admin_dashboard_stats** - Statistik untuk dashboard admin
- **v_monthly_revenue** - Laporan revenue bulanan
- **v_popular_games** - Games populer berdasarkan transaksi

### Functions:
- **create_admin_stats()** - Generate statistik admin
- **update_updated_at_column()** - Auto update timestamp

## Environment Configuration

Update `.env` file:

```env
DB_DRIVER=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USER=gametop_user
DB_PASSWORD=your_secure_password
DB_NAME=gametop_db
DB_SSLMODE=disable
```

## Optional Sample Data

Jika ingin sample data untuk testing:

```bash
psql -U postgres -d gametop_db -h localhost -f sample_data.sql
```

## Production Checklist

- [ ] Ganti default password
- [ ] Setup SSL connection
- [ ] Configure backup strategy
- [ ] Set proper user permissions
- [ ] Monitor database performance

Schema ini siap production dan tidak berisi data sample, Anda bebas menambahkan data sesuai kebutuhan.