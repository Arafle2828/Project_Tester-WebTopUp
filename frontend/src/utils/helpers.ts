export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount)
}

export const formatNumber = (amount: number): string => {
  return amount.toLocaleString('id-ID')
}

export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validateGameId = (gameType: string, gameId: string): boolean => {
  // Basic validation - you can make this more specific per game
  switch(gameType) {
    case 'ml':
      return /^\d{8,10}$/.test(gameId) // 8-10 digits
    case 'ff':
      return /^\d{8,12}$/.test(gameId) // 8-12 digits
    case 'pubg':
      return /^\d{8,10}$/.test(gameId) // 8-10 digits
    case 'valorant':
      return /^[a-zA-Z0-9#]{3,16}$/.test(gameId) // Riot ID format
    case 'genshin':
      return /^\d{9}$/.test(gameId) // 9 digits
    case 'coc':
      return /^#[A-Z0-9]{8,9}$/.test(gameId) // # followed by 8-9 characters
    default:
      return gameId.length > 0
  }
}

export const smoothScrollTo = (element: HTMLElement | null): void => {
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export const generateOrderId = (): string => {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `GT${timestamp}${random}`
}

export const getGameIdPlaceholder = (gameType: string): string => {
  switch(gameType) {
    case 'ml':
      return 'Contoh: 123456789'
    case 'ff':
      return 'Contoh: 1234567890'
    case 'pubg':
      return 'Contoh: 5123456789'
    case 'valorant':
      return 'Contoh: PlayerName#1234'
    case 'genshin':
      return 'Contoh: 123456789'
    case 'coc':
      return 'Contoh: #ABC123DEF'
    default:
      return 'Masukkan ID Game'
  }
}

export const getGameIdErrorMessage = (gameType: string): string => {
  switch(gameType) {
    case 'ml':
      return 'ID Mobile Legends harus 8-10 digit angka'
    case 'ff':
      return 'ID Free Fire harus 8-12 digit angka'
    case 'pubg':
      return 'ID PUBG Mobile harus 8-10 digit angka'
    case 'valorant':
      return 'ID Valorant format: NamaPlayer#1234'
    case 'genshin':
      return 'UID Genshin Impact harus 9 digit angka'
    case 'coc':
      return 'Player Tag CoC format: #ABC123DEF'
    default:
      return 'Format ID game tidak valid'
  }
}