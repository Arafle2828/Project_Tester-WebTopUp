// API utility functions for GameTop frontend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
const API_BASE_PATH = process.env.NEXT_PUBLIC_API_BASE_PATH || '/api/v1';

export const API_URL = `${API_BASE_URL}${API_BASE_PATH}`;

// API endpoints
export const API_ENDPOINTS = {
  games: {
    list: '/games',
    search: '/games/search',
    suggestions: '/games/suggestions',
    filterOptions: '/games/filter-options',
    detail: (id: string) => `/games/${id}`,
    denominations: (id: string) => `/games/${id}/denominations`,
  },
  topup: {
    create: '/topup',
    detail: (id: string) => `/topup/${id}`,
    status: (id: string) => `/topup/${id}/status`,
    verify: (id: string) => `/topup/${id}/verify`,
  },
  payment: {
    methods: '/payment/methods',
    process: '/payment/process',
    status: (id: string) => `/payment/status/${id}`,
    webhook: '/payment/webhook',
  },
  contact: {
    send: '/contact',
  },
  admin: {
    dashboard: '/admin/dashboard',
    transactions: '/admin/transactions',
    updateTransaction: (id: string) => `/admin/transactions/${id}/status`,
  },
  health: '/health',
};

// Helper function to build full API URL
export const buildApiUrl = (endpoint: string): string => {
  // In development, bypass Next.js proxy and call backend directly
  // This fixes the 404 issue while backend is actually working
  if (process.env.NODE_ENV === 'development') {
    return `http://localhost:8080${API_BASE_PATH}${endpoint}`;
  }
  // In production, use environment URL
  return `${API_URL}${endpoint}`;
};

// Generic API fetch wrapper
export const apiCall = async <T = any>(
  endpoint: string,
  options?: RequestInit
): Promise<T> => {
  const url = buildApiUrl(endpoint);
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, defaultOptions);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`API call failed for ${endpoint}:`, error);
    throw error;
  }
};

// Specific API functions
export const gamesApi = {
  search: (params: URLSearchParams) => {
    const searchEndpoint = `${API_ENDPOINTS.games.search}?${params.toString()}`;
    return apiCall(searchEndpoint);
  },
  
  getFilterOptions: () =>
    apiCall(API_ENDPOINTS.games.filterOptions),
  
  getSuggestions: (query: string) => {
    const suggestionsEndpoint = `${API_ENDPOINTS.games.suggestions}?q=${encodeURIComponent(query)}`;
    return apiCall(suggestionsEndpoint);
  },
  
  getList: () =>
    apiCall(API_ENDPOINTS.games.list),
  
  getDetail: (id: string) =>
    apiCall(API_ENDPOINTS.games.detail(id)),
  
  getDenominations: (id: string) =>
    apiCall(API_ENDPOINTS.games.denominations(id)),
};

export default {
  buildApiUrl,
  apiCall,
  gamesApi,
  API_ENDPOINTS,
};