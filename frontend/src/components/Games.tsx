'use client'

import React, { useState, useEffect } from 'react'
import { Crown, Flame, Star, Zap, Gem, Shield, Loader2, AlertCircle } from 'lucide-react'
import SearchBar from './SearchBar'
import FilterPanel from './FilterPanel'
import Pagination from './Pagination'
import { gamesApi } from '@/utils/api'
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
      const data = await gamesApi.getFilterOptions()
      if (data.success && data.data) {
        // Ensure all required properties exist with fallbacks
        setFilterOptions({
          categories: data.data.categories || [],
          publishers: data.data.publishers || [],
          priceRange: data.data.priceRange || { min: 0, max: 1000000 },
          sortOptions: data.data.sortOptions || []
        })
      }
    } catch (error) {
      console.error('Error fetching filter options:', error)
      // Keep the default filterOptions state on error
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

      const data = await gamesApi.search(queryParams)
      
      if (data.success) {
        setSearchResponse(data.data)
        setGames(data.data?.games || [])
      } else {
        setError(data.error || 'Failed to fetch games')
        setGames([]) // Set empty array on error
      }
    } catch (error) {
      console.error('Error fetching games:', error)
      setError('Failed to connect to server')
      setGames([]) // Set empty array on catch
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

  return (
    <section id="games" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-pink-900/20"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Pilih <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Game</span> Favorit
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Top up game favoritmu dengan mudah dan cepat. Dapatkan item in-game yang kamu inginkan!
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
          {/* Search Bar */}
          <div className="lg:col-span-3">
            <SearchBar
              onSearch={handleSearch}
              onSuggestionSelect={handleSuggestionSelect}
              placeholder="Search games by name or category..."
              className="w-full"
            />
          </div>

          {/* Filter Panel - Desktop */}
          <div className="hidden lg:block">
            <FilterPanel
              filters={filters}
              filterOptions={filterOptions}
              onFiltersChange={handleFiltersChange}
              onClearFilters={handleClearFilters}
            />
          </div>
        </div>

        {/* Filter Panel - Mobile */}
        <div className="lg:hidden mb-8">
          <FilterPanel
            filters={filters}
            filterOptions={filterOptions}
            onFiltersChange={handleFiltersChange}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Results Summary */}
        {searchResponse && (
          <div className="mb-8 text-white/80">
            <p>
              Showing {searchResponse.games.length} of {searchResponse.total} games
              {filters.query && ` for "${filters.query}"`}
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-blue-400 animate-spin mr-3" />
            <span className="text-white">Loading games...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Error Loading Games</h3>
              <p className="text-white/60 mb-4">{error}</p>
              <button
                onClick={fetchGames}
                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Games Grid */}
        {!loading && !error && (
          <>
            {games.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🎮</div>
                <h3 className="text-2xl font-semibold text-white mb-2">No Games Found</h3>
                <p className="text-white/60 mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={handleClearFilters}
                  className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
                {games.map((game) => {
                  const IconComponent = getIconComponent('Star') // Default to Star for now
                  
                  return (
                    <div
                      key={game.id}
                      className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-105"
                    >
                      {/* Game Icon */}
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        {game.icon ? (
                          <img 
                            src={game.icon} 
                            alt={game.name}
                            className="w-12 h-12 object-cover rounded-lg"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <IconComponent className="w-8 h-8 text-white" />
                        )}
                      </div>

                      {/* Game Info */}
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {game.name}
                      </h3>
                      <p className="text-white/60 text-sm mb-3">
                        {game.description}
                      </p>
                      
                      {/* Category and Publisher */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {game.category && (
                          <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                            {game.category.replace('-', ' ')}
                          </span>
                        )}
                        {game.publisher && (
                          <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full">
                            {game.publisher}
                          </span>
                        )}
                      </div>

                      {/* Price */}
                      <div className="text-white/80 text-sm mb-4">
                        <span className="text-green-400 font-semibold">
                          {formatPrice(game.minPrice)}
                        </span>
                        {game.maxPrice > 0 && (
                          <span> - {formatPrice(game.maxPrice)}</span>
                        )}
                      </div>

                      {/* Top Up Button */}
                      <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 transform group-hover:scale-105">
                        Top Up Sekarang
                      </button>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Pagination */}
            {searchResponse && searchResponse.totalPages > 1 && (
              <Pagination
                currentPage={searchResponse.page}
                totalPages={searchResponse.totalPages}
                hasNext={searchResponse.hasNext}
                hasPrevious={searchResponse.hasPrevious}
                onPageChange={handlePageChange}
                className="mt-12"
              />
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default Games