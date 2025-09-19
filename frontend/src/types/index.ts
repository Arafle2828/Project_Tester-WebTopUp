export interface GameData {
  name: string;
  denominations: Denomination[];
}

export interface Denomination {
  value: number;
  price: number;
  label: string;
}

export interface GameType {
  ml: GameData;
  ff: GameData;
  pubg: GameData;
  valorant: GameData;
  genshin: GameData;
  coc: GameData;
}

export interface TopUpFormData {
  game: string;
  gameId: string;
  nominal: string;
  payment: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface Game {
  id: string;
  name: string;
  icon: string;
  description: string;
  minPrice: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'ewallet' | 'bank';
  icon: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Step {
  number: number;
  title: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ContactInfo {
  type: 'email' | 'phone' | 'whatsapp';
  icon: string;
  title: string;
  value: string;
}