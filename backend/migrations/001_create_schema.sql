-- GameTop Database Schema for PostgreSQL
-- Created: September 19, 2025
-- Description: Clean database schema for game top-up website (No seed data)

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable trigram extension for full-text search
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Drop tables if they exist (for clean reinstall)
DROP TABLE IF EXISTS transaction_logs CASCADE;
DROP TABLE IF EXISTS transactions CASCADE;
DROP TABLE IF EXISTS denominations CASCADE;
DROP TABLE IF EXISTS payment_methods CASCADE;
DROP TABLE IF EXISTS games CASCADE;

-- Create Games table
CREATE TABLE games (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(500),
    category VARCHAR(100) NOT NULL DEFAULT 'action',
    publisher VARCHAR(255),
    min_price INTEGER NOT NULL DEFAULT 0,
    max_price INTEGER DEFAULT 0,
    popularity_score INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create Denominations table
CREATE TABLE denominations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE ON UPDATE CASCADE,
    value INTEGER NOT NULL,
    price INTEGER NOT NULL,
    label VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create Payment Methods table
CREATE TABLE payment_methods (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    type VARCHAR(100) NOT NULL, -- bank, ewallet, virtual_account, credit_card
    description TEXT,
    icon VARCHAR(500),
    admin_fee INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create Transactions table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    denomination_id UUID NOT NULL REFERENCES denominations(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    payment_method_id UUID NOT NULL REFERENCES payment_methods(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    customer_game_id VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255),
    customer_phone VARCHAR(50),
    amount INTEGER NOT NULL,
    currency VARCHAR(10) DEFAULT 'IDR',
    status VARCHAR(50) DEFAULT 'pending', -- pending, success, failed, cancelled
    payment_status VARCHAR(50) DEFAULT 'pending', -- pending, paid, failed, expired
    payment_id VARCHAR(255),
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create Transaction Logs table
CREATE TABLE transaction_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    transaction_id UUID NOT NULL REFERENCES transactions(id) ON DELETE CASCADE ON UPDATE CASCADE,
    status VARCHAR(50) NOT NULL,
    message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_games_slug ON games(slug);
CREATE INDEX idx_games_is_active ON games(is_active);
CREATE INDEX idx_games_category ON games(category);
CREATE INDEX idx_games_publisher ON games(publisher);
CREATE INDEX idx_games_min_price ON games(min_price);
CREATE INDEX idx_games_max_price ON games(max_price);
CREATE INDEX idx_games_popularity_score ON games(popularity_score);
CREATE INDEX idx_games_name_trgm ON games USING gin(name gin_trgm_ops);
CREATE INDEX idx_games_description_trgm ON games USING gin(description gin_trgm_ops);
CREATE INDEX idx_games_search_composite ON games(is_active, category, min_price, popularity_score);
CREATE INDEX idx_denominations_game_id ON denominations(game_id);
CREATE INDEX idx_denominations_is_active ON denominations(is_active);
CREATE INDEX idx_payment_methods_type ON payment_methods(type);
CREATE INDEX idx_payment_methods_is_active ON payment_methods(is_active);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_payment_status ON transactions(payment_status);
CREATE INDEX idx_transactions_customer_game_id ON transactions(customer_game_id);
CREATE INDEX idx_transactions_created_at ON transactions(created_at);
CREATE INDEX idx_transaction_logs_transaction_id ON transaction_logs(transaction_id);
CREATE INDEX idx_transaction_logs_created_at ON transaction_logs(created_at);

-- Create trigger function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_games_updated_at 
    BEFORE UPDATE ON games 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_denominations_updated_at 
    BEFORE UPDATE ON denominations 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payment_methods_updated_at 
    BEFORE UPDATE ON payment_methods 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_transactions_updated_at 
    BEFORE UPDATE ON transactions 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create views for commonly used queries

-- View for active games with denomination count
CREATE OR REPLACE VIEW v_games_with_denominations AS
SELECT 
    g.id,
    g.name,
    g.slug,
    g.description,
    g.icon,
    g.min_price,
    g.is_active,
    g.created_at,
    g.updated_at,
    COUNT(d.id) as denomination_count,
    MIN(d.price) as min_denomination_price,
    MAX(d.price) as max_denomination_price
FROM games g
LEFT JOIN denominations d ON g.id = d.game_id AND d.is_active = true
WHERE g.is_active = true
GROUP BY g.id, g.name, g.slug, g.description, g.icon, g.min_price, g.is_active, g.created_at, g.updated_at
ORDER BY g.name;

-- View for transaction summary
CREATE OR REPLACE VIEW v_transaction_summary AS
SELECT 
    t.id,
    t.customer_game_id,
    t.customer_email,
    t.amount,
    t.currency,
    t.status,
    t.payment_status,
    t.created_at,
    t.updated_at,
    g.name as game_name,
    g.slug as game_slug,
    d.label as denomination_label,
    d.value as denomination_value,
    pm.name as payment_method_name,
    pm.type as payment_method_type
FROM transactions t
JOIN games g ON t.game_id = g.id
JOIN denominations d ON t.denomination_id = d.id
JOIN payment_methods pm ON t.payment_method_id = pm.id
ORDER BY t.created_at DESC;

-- Admin dashboard statistics view
CREATE OR REPLACE VIEW v_admin_dashboard_stats AS
SELECT 
    (SELECT COUNT(*) FROM transactions) as total_transactions,
    (SELECT COUNT(*) FROM transactions WHERE status = 'success') as success_transactions,
    (SELECT COUNT(*) FROM transactions WHERE status = 'pending') as pending_transactions,
    (SELECT COUNT(*) FROM transactions WHERE status = 'failed') as failed_transactions,
    (SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE status = 'success') as total_revenue,
    (SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE status = 'success' AND DATE(created_at) = CURRENT_DATE) as today_revenue,
    (SELECT COUNT(*) FROM transactions WHERE DATE(created_at) = CURRENT_DATE) as today_transactions,
    (SELECT COUNT(*) FROM games WHERE is_active = true) as active_games,
    (SELECT COUNT(*) FROM payment_methods WHERE is_active = true) as active_payment_methods;

-- Monthly revenue report view
CREATE OR REPLACE VIEW v_monthly_revenue AS
SELECT 
    DATE_TRUNC('month', created_at) as month,
    COUNT(*) as transaction_count,
    SUM(amount) as total_revenue,
    COUNT(*) FILTER (WHERE status = 'success') as success_count,
    COUNT(*) FILTER (WHERE status = 'pending') as pending_count,
    COUNT(*) FILTER (WHERE status = 'failed') as failed_count
FROM transactions 
WHERE created_at >= CURRENT_DATE - INTERVAL '12 months'
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY month DESC;

-- Popular games view
CREATE OR REPLACE VIEW v_popular_games AS
SELECT 
    g.id,
    g.name,
    g.slug,
    g.icon,
    COUNT(t.id) as transaction_count,
    COALESCE(SUM(t.amount), 0) as total_revenue,
    COUNT(t.id) FILTER (WHERE t.status = 'success') as success_count
FROM games g
LEFT JOIN transactions t ON g.id = t.game_id
WHERE g.is_active = true
GROUP BY g.id, g.name, g.slug, g.icon
ORDER BY transaction_count DESC, total_revenue DESC;

-- Create admin stats function
CREATE OR REPLACE FUNCTION create_admin_stats()
RETURNS TABLE(
    total_transactions BIGINT,
    total_revenue BIGINT,
    pending_transactions BIGINT,
    success_transactions BIGINT,
    failed_transactions BIGINT,
    total_games BIGINT,
    active_games BIGINT,
    total_payment_methods BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        (SELECT COUNT(*) FROM transactions) as total_transactions,
        (SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE status = 'success') as total_revenue,
        (SELECT COUNT(*) FROM transactions WHERE status = 'pending') as pending_transactions,
        (SELECT COUNT(*) FROM transactions WHERE status = 'success') as success_transactions,
        (SELECT COUNT(*) FROM transactions WHERE status = 'failed') as failed_transactions,
        (SELECT COUNT(*) FROM games) as total_games,
        (SELECT COUNT(*) FROM games WHERE is_active = true) as active_games,
        (SELECT COUNT(*) FROM payment_methods WHERE is_active = true) as total_payment_methods;
END;
$$ LANGUAGE plpgsql;

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'GameTop Database Schema created successfully!';
    RAISE NOTICE 'Total tables created: 5';
    RAISE NOTICE 'Total indexes created: 10';
    RAISE NOTICE 'Total triggers created: 4';
    RAISE NOTICE 'Total views created: 5';
    RAISE NOTICE 'Total functions created: 2';
    RAISE NOTICE 'Schema ready for data insertion';
END $$;