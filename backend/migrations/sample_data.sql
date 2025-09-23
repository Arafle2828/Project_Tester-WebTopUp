-- Optional Sample Data for GameTop Database
-- Run this ONLY if you want some sample data for testing
-- You can customize this based on your needs

-- Sample Games (Anda bisa edit sesuai kebutuhan)
INSERT INTO games (name, slug, description, icon, category, publisher, min_price, max_price, popularity_score) VALUES
('Mobile Legends', 'mobile-legends', 'Top up Diamond Mobile Legends', '/images/games/ml.png', 'moba', 'Moonton', 5000, 500000, 95),
('Free Fire', 'free-fire', 'Top up Diamond Free Fire', '/images/games/ff.png', 'battle-royale', 'Garena', 5000, 500000, 92),
('PUBG Mobile', 'pubg-mobile', 'Top up UC PUBG Mobile', '/images/games/pubg.png', 'battle-royale', 'Tencent Games', 10000, 1000000, 88),
('Valorant', 'valorant', 'Top up VP Valorant', '/images/games/valorant.png', 'fps', 'Riot Games', 15000, 750000, 85),
('Genshin Impact', 'genshin-impact', 'Top up Genesis Crystal Genshin Impact', '/images/games/genshin.png', 'rpg', 'miHoYo', 16000, 1600000, 90),
('Clash of Clans', 'clash-of-clans', 'Top up Gems Clash of Clans', '/images/games/coc.png', 'strategy', 'Supercell', 15000, 1500000, 82),
('Arena of Valor', 'arena-of-valor', 'Top up Voucher Arena of Valor', '/images/games/aov.png', 'moba', 'Tencent Games', 12000, 500000, 75),
('Call of Duty Mobile', 'call-of-duty-mobile', 'Top up CP Call of Duty Mobile', '/images/games/codm.png', 'fps', 'Activision', 15000, 750000, 83);

-- Sample Denominations untuk Mobile Legends
INSERT INTO denominations (game_id, value, price, label) VALUES
((SELECT id FROM games WHERE slug = 'mobile-legends'), 86, 20000, '86 Diamond'),
((SELECT id FROM games WHERE slug = 'mobile-legends'), 172, 40000, '172 Diamond'),
((SELECT id FROM games WHERE slug = 'mobile-legends'), 257, 60000, '257 Diamond'),
((SELECT id FROM games WHERE slug = 'mobile-legends'), 344, 80000, '344 Diamond'),
((SELECT id FROM games WHERE slug = 'mobile-legends'), 429, 100000, '429 Diamond');

-- Sample Denominations untuk Free Fire
INSERT INTO denominations (game_id, value, price, label) VALUES
((SELECT id FROM games WHERE slug = 'free-fire'), 70, 10000, '70 Diamond'),
((SELECT id FROM games WHERE slug = 'free-fire'), 140, 20000, '140 Diamond'),
((SELECT id FROM games WHERE slug = 'free-fire'), 355, 50000, '355 Diamond'),
((SELECT id FROM games WHERE slug = 'free-fire'), 720, 100000, '720 Diamond');

-- Sample Denominations untuk PUBG Mobile
INSERT INTO denominations (game_id, value, price, label) VALUES
((SELECT id FROM games WHERE slug = 'pubg-mobile'), 60, 15000, '60 UC'),
((SELECT id FROM games WHERE slug = 'pubg-mobile'), 325, 75000, '325 UC'),
((SELECT id FROM games WHERE slug = 'pubg-mobile'), 660, 150000, '660 UC'),
((SELECT id FROM games WHERE slug = 'pubg-mobile'), 1800, 400000, '1800 UC');

-- Sample Denominations untuk Valorant
INSERT INTO denominations (game_id, value, price, label) VALUES
((SELECT id FROM games WHERE slug = 'valorant'), 420, 50000, '420 VP'),
((SELECT id FROM games WHERE slug = 'valorant'), 700, 80000, '700 VP'),
((SELECT id FROM games WHERE slug = 'valorant'), 1375, 150000, '1375 VP'),
((SELECT id FROM games WHERE slug = 'valorant'), 2400, 250000, '2400 VP');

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