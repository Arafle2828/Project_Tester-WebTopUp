'use client'

import React, { useState, useEffect } from 'react'
import { Crown, Flame, Star, Zap, Gem, Shield, Loader2, AlertCircle } from 'lucide-react'
import SearchBar from './SearchBar'
import FilterPanel from './FilterPanel'
import Pagination from './Pagination'
import type { Game, SearchFilters, FilterOptions, SearchResponse, GameSuggestion, ApiResponse } from '@/types'

const Games: React.FC = () => {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchResponse, setSearchResponse] = useState<SearchResponse | null>(null)
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    categories: [],
    publishers: [],
    priceRange: { min: 0, max: 1000000 },
    sortOptions: []
  })
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: '',
    publisher: '',
    minPrice: undefined,
    maxPrice: undefined,
    sortBy: 'name',
    sortOrder: 'asc',
    page: 1,
    limit: 12
  })

  // Fetch filter options on component mount
  useEffect(() => {
    fetchFilterOptions()
  }, [])

  // Fetch games when filters change
  useEffect(() => {
    fetchGames()
  }, [filters])

  const fetchFilterOptions = async () => {
    try {
      const response = await fetch('/api/v1/games/filter-options')
      const data: ApiResponse<FilterOptions> = await response.json()
      if (data.success) {
        setFilterOptions(data.data)
      }
    } catch (error) {
      console.error('Error fetching filter options:', error)
    }
  }

  const fetchGames = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const queryParams = new URLSearchParams()
      
      if (filters.query) queryParams.append('query', filters.query)
      if (filters.category) queryParams.append('category', filters.category)
      if (filters.publisher) queryParams.append('publisher', filters.publisher)
      if (filters.minPrice) queryParams.append('min_price', filters.minPrice.toString())
      if (filters.maxPrice) queryParams.append('max_price', filters.maxPrice.toString())
      if (filters.sortBy) queryParams.append('sort_by', filters.sortBy)
      if (filters.sortOrder) queryParams.append('sort_order', filters.sortOrder)
      if (filters.page) queryParams.append('page', filters.page.toString())
      if (filters.limit) queryParams.append('limit', filters.limit.toString())

      const response = await fetch(`/api/v1/games/search?${queryParams.toString()}`)
      const data: ApiResponse<SearchResponse> = await response.json()
      
      if (data.success) {
        setSearchResponse(data.data)
        setGames(data.data.games)
      } else {
        setError(data.error || 'Failed to fetch games')
      }
    } catch (error) {
      console.error('Error fetching games:', error)
      setError('Failed to connect to server')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (query: string) => {
    setFilters(prev => ({ ...prev, query, page: 1 }))
  }

  const handleSuggestionSelect = (suggestion: GameSuggestion) => {
    setFilters(prev => ({ ...prev, query: suggestion.name, page: 1 }))
  }

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters)
  }

  const handleClearFilters = () => {
    setFilters({
      query: '',
      category: '',
      publisher: '',
      minPrice: undefined,
      maxPrice: undefined,
      sortBy: 'name',
      sortOrder: 'asc',
      page: 1,
      limit: 12
    })
  }

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }))
  }

  const getIconComponent = (iconName: string) => {
    const iconMap: { [key: string]: React.ComponentType<any> } = {
      Flame,
      Crown,
      Star,
      Zap,
      Gem,
      Shield
    }
    return iconMap[iconName] || Star
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }
  ]

  const getIcon = (iconName: string) => {
    const icons = {
      Flame: Flame,
      Crown: Crown,
      Star: Star,
      Zap: Zap,
      Gem: Gem,
      Shield: Shield,
    }
    const IconComponent = icons[iconName as keyof typeof icons] || Star
    return <IconComponent size={40} />
  }

  const handleTopUp = (gameId: string) => {
    // This will open the top up modal with the selected game
    console.log(`Opening top up for game: ${gameId}`)
  }

  return (
    <section id="games" className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Game Populer
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pilih game favoritmu dan lakukan top up dengan mudah. Kami mendukung berbagai game populer dengan proses yang cepat dan aman.
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game, index) => (
            <div
              key={game.id}
              className="card p-6 text-center group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Game Icon */}
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                {getIcon(game.icon)}
              </div>

              {/* Game Info */}
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                {game.name}
              </h3>
              <p className="text-gray-600 mb-6">
                {game.description}
              </p>

              {/* Top Up Button */}
              <button
                onClick={() => handleTopUp(game.id)}
                className="btn btn-primary w-full group-hover:scale-105 transition-transform duration-300"
              >
                Top Up
              </button>

              {/* Price Badge */}
              <div className="mt-4 inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                Mulai Rp {game.minPrice.toLocaleString('id-ID')}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Tidak Menemukan Game Favoritmu?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Hubungi customer service kami untuk request game baru atau dapatkan bantuan
            </p>
            <button className="btn btn-secondary bg-white text-primary-600 hover:bg-gray-100">
              Hubungi CS
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Games