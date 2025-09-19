-- Optional Sample Data for GameTop Database
-- Run this ONLY if you want some sample data for testing
-- You can customize this based on your needs

-- Sample Games (Anda bisa edit sesuai kebutuhan)
INSERT INTO games (name, slug, description, icon, min_price) VALUES
('Mobile Legends', 'mobile-legends', 'Top up Diamond Mobile Legends', '/images/games/ml.png', 5000),
('Free Fire', 'free-fire', 'Top up Diamond Free Fire', '/images/games/ff.png', 5000),
('PUBG Mobile', 'pubg-mobile', 'Top up UC PUBG Mobile', '/images/games/pubg.png', 10000),
('Valorant', 'valorant', 'Top up VP Valorant', '/images/games/valorant.png', 15000);

-- Sample Denominations untuk Mobile Legends
INSERT INTO denominations (game_id, value, price, label) VALUES
((SELECT id FROM games WHERE slug = 'mobile-legends'), 86, 20000, '86 Diamond'),
((SELECT id FROM games WHERE slug = 'mobile-legends'), 172, 40000, '172 Diamond'),
((SELECT id FROM games WHERE slug = 'mobile-legends'), 257, 60000, '257 Diamond');

-- Sample Payment Methods
INSERT INTO payment_methods (name, type, description, icon, admin_fee) VALUES
('DANA', 'ewallet', 'Pembayaran via DANA', '/images/payment/dana.png', 1000),
('OVO', 'ewallet', 'Pembayaran via OVO', '/images/payment/ovo.png', 1000),
('GoPay', 'ewallet', 'Pembayaran via GoPay', '/images/payment/gopay.png', 1000),
('Bank BCA', 'bank', 'Transfer Bank BCA', '/images/payment/bca.png', 2500),
('Bank Mandiri', 'bank', 'Transfer Bank Mandiri', '/images/payment/mandiri.png', 2500);

-- Check data yang sudah diinsert
SELECT 'Games created:' as info, COUNT(*) as count FROM games
UNION ALL
SELECT 'Denominations created:', COUNT(*) FROM denominations  
UNION ALL
SELECT 'Payment methods created:', COUNT(*) FROM payment_methods;