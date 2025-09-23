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
  slug: string;
  icon: string;
  description: string;
  category: string;
  publisher: string;
  minPrice: number;
  maxPrice: number;
  popularityScore: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  denominations?: Denomination[];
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

// Search and Filter Types
export interface SearchFilters {
  query?: string;
  category?: string;
  publisher?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'name' | 'price' | 'popularity';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface SearchResponse {
  games: Game[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface FilterOptions {
  categories: string[];
  publishers: string[];
  priceRange: {
    min: number;
    max: number;
  };
  sortOptions: SortOption[];
}

export interface SortOption {
  value: string;
  label: string;
}

export interface GameSuggestion {
  id: string;
  name: string;
  slug: string;
  icon: string;
  category: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// Search Component Props Types
export interface SearchBarProps {
  onSearch: (query: string) => void;
  onSuggestionSelect: (game: GameSuggestion) => void;
  placeholder?: string;
  className?: string;
}

export interface FilterPanelProps {
  filters: SearchFilters;
  filterOptions: FilterOptions;
  onFiltersChange: (filters: SearchFilters) => void;
  onClearFilters: () => void;
  className?: string;
}

export interface GameGridProps {
  games: Game[];
  isLoading?: boolean;
  onGameSelect?: (game: Game) => void;
  className?: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
  onPageChange: (page: number) => void;
  className?: string;
}