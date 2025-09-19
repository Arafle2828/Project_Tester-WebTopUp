import type { GameType, PaymentMethod } from '@/types'

export const gameData: GameType = {
  ml: {
    name: 'Mobile Legends',
    denominations: [
      { value: 86, price: 20000, label: '86 Diamond' },
      { value: 172, price: 40000, label: '172 Diamond' },
      { value: 257, price: 60000, label: '257 Diamond' },
      { value: 344, price: 80000, label: '344 Diamond' },
      { value: 429, price: 100000, label: '429 Diamond' },
      { value: 514, price: 120000, label: '514 Diamond' },
      { value: 706, price: 150000, label: '706 Diamond' },
      { value: 878, price: 200000, label: '878 Diamond' }
    ]
  },
  ff: {
    name: 'Free Fire',
    denominations: [
      { value: 70, price: 10000, label: '70 Diamond' },
      { value: 140, price: 20000, label: '140 Diamond' },
      { value: 210, price: 30000, label: '210 Diamond' },
      { value: 280, price: 40000, label: '280 Diamond' },
      { value: 355, price: 50000, label: '355 Diamond' },
      { value: 425, price: 60000, label: '425 Diamond' },
      { value: 720, price: 100000, label: '720 Diamond' },
      { value: 1450, price: 200000, label: '1450 Diamond' }
    ]
  },
  pubg: {
    name: 'PUBG Mobile',
    denominations: [
      { value: 60, price: 15000, label: '60 UC' },
      { value: 120, price: 30000, label: '120 UC' },
      { value: 180, price: 45000, label: '180 UC' },
      { value: 300, price: 75000, label: '300 UC' },
      { value: 600, price: 150000, label: '600 UC' },
      { value: 1200, price: 300000, label: '1200 UC' },
      { value: 1800, price: 450000, label: '1800 UC' },
      { value: 3000, price: 750000, label: '3000 UC' }
    ]
  },
  valorant: {
    name: 'Valorant',
    denominations: [
      { value: 420, price: 50000, label: '420 VP' },
      { value: 700, price: 75000, label: '700 VP' },
      { value: 1375, price: 150000, label: '1375 VP' },
      { value: 2050, price: 225000, label: '2050 VP' },
      { value: 3500, price: 375000, label: '3500 VP' },
      { value: 5350, price: 575000, label: '5350 VP' },
      { value: 7000, price: 750000, label: '7000 VP' },
      { value: 11000, price: 1200000, label: '11000 VP' }
    ]
  },
  genshin: {
    name: 'Genshin Impact',
    denominations: [
      { value: 60, price: 15000, label: '60 Genesis Crystal' },
      { value: 120, price: 30000, label: '120 Genesis Crystal' },
      { value: 180, price: 45000, label: '180 Genesis Crystal' },
      { value: 300, price: 75000, label: '300 Genesis Crystal' },
      { value: 600, price: 150000, label: '600 Genesis Crystal' },
      { value: 1200, price: 300000, label: '1200 Genesis Crystal' },
      { value: 1800, price: 450000, label: '1800 Genesis Crystal' },
      { value: 3000, price: 750000, label: '3000 Genesis Crystal' }
    ]
  },
  coc: {
    name: 'Clash of Clans',
    denominations: [
      { value: 80, price: 15000, label: '80 Gems' },
      { value: 500, price: 75000, label: '500 Gems' },
      { value: 1200, price: 150000, label: '1200 Gems' },
      { value: 2500, price: 300000, label: '2500 Gems' },
      { value: 6500, price: 750000, label: '6500 Gems' },
      { value: 14000, price: 1500000, label: '14000 Gems' }
    ]
  }
}

export const paymentMethods: PaymentMethod[] = [
  { id: 'dana', name: 'DANA', type: 'ewallet', icon: 'wallet' },
  { id: 'ovo', name: 'OVO', type: 'ewallet', icon: 'wallet' },
  { id: 'gopay', name: 'GoPay', type: 'ewallet', icon: 'wallet' },
  { id: 'shopee', name: 'ShopeePay', type: 'ewallet', icon: 'wallet' },
  { id: 'bca', name: 'BCA', type: 'bank', icon: 'credit-card' },
  { id: 'mandiri', name: 'Mandiri', type: 'bank', icon: 'credit-card' },
  { id: 'bni', name: 'BNI', type: 'bank', icon: 'credit-card' },
  { id: 'bri', name: 'BRI', type: 'bank', icon: 'credit-card' },
]