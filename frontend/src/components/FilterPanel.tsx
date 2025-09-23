import React, { useState } from 'react';
import { ChevronDown, Filter, X, DollarSign, Star, User } from 'lucide-react';
import { FilterPanelProps, SearchFilters } from '@/types';

const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  filterOptions,
  onFiltersChange,
  onClearFilters,
  className = ""
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openSections, setOpenSections] = useState({
    category: true,
    publisher: false,
    price: false,
    sort: true
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const updateFilters = (newFilters: Partial<SearchFilters>) => {
    onFiltersChange({ ...filters, ...newFilters, page: 1 });
  };

  const hasActiveFilters = () => {
    return !!(filters.category || filters.publisher || filters.minPrice || filters.maxPrice);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className={`${className}`}>
      {/* Mobile Filter Toggle */}
      <div className="md:hidden mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white hover:bg-white/15 transition-all duration-300"
        >
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5" />
            <span>Filters</span>
            {hasActiveFilters() && (
              <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full">
                Active
              </span>
            )}
          </div>
          <ChevronDown className={`w-5 h-5 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Filter Panel */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:block space-y-6`}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </h3>
          {hasActiveFilters() && (
            <button
              onClick={onClearFilters}
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center space-x-1"
            >
              <X className="w-4 h-4" />
              <span>Clear All</span>
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('category')}
            className="flex items-center justify-between w-full text-white hover:text-blue-400 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4" />
              <span className="font-medium">Category</span>
            </div>
            <ChevronDown className={`w-4 h-4 transform transition-transform ${openSections.category ? 'rotate-180' : ''}`} />
          </button>
          
          {openSections.category && (
            <div className="space-y-2 pl-6">
              <label className="flex items-center space-x-2 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  checked={!filters.category}
                  onChange={() => updateFilters({ category: undefined })}
                  className="w-4 h-4 text-blue-500 bg-white/10 border-white/30 focus:ring-blue-500 focus:ring-2"
                />
                <span className="text-white/80 group-hover:text-white transition-colors">All Categories</span>
              </label>
              {(filterOptions.categories || []).map((category) => (
                <label key={category} className="flex items-center space-x-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    checked={filters.category === category}
                    onChange={() => updateFilters({ category })}
                    className="w-4 h-4 text-blue-500 bg-white/10 border-white/30 focus:ring-blue-500 focus:ring-2"
                  />
                  <span className="text-white/80 group-hover:text-white transition-colors capitalize">
                    {category.replace('-', ' ')}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Publisher Filter */}
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('publisher')}
            className="flex items-center justify-between w-full text-white hover:text-blue-400 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span className="font-medium">Publisher</span>
            </div>
            <ChevronDown className={`w-4 h-4 transform transition-transform ${openSections.publisher ? 'rotate-180' : ''}`} />
          </button>
          
          {openSections.publisher && (
            <div className="space-y-2 pl-6">
              <label className="flex items-center space-x-2 cursor-pointer group">
                <input
                  type="radio"
                  name="publisher"
                  checked={!filters.publisher}
                  onChange={() => updateFilters({ publisher: undefined })}
                  className="w-4 h-4 text-blue-500 bg-white/10 border-white/30 focus:ring-blue-500 focus:ring-2"
                />
                <span className="text-white/80 group-hover:text-white transition-colors">All Publishers</span>
              </label>
              {(filterOptions.publishers || []).map((publisher) => (
                <label key={publisher} className="flex items-center space-x-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="publisher"
                    checked={filters.publisher === publisher}
                    onChange={() => updateFilters({ publisher })}
                    className="w-4 h-4 text-blue-500 bg-white/10 border-white/30 focus:ring-blue-500 focus:ring-2"
                  />
                  <span className="text-white/80 group-hover:text-white transition-colors">{publisher}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Price Range Filter */}
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('price')}
            className="flex items-center justify-between w-full text-white hover:text-blue-400 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <DollarSign className="w-4 h-4" />
              <span className="font-medium">Price Range</span>
            </div>
            <ChevronDown className={`w-4 h-4 transform transition-transform ${openSections.price ? 'rotate-180' : ''}`} />
          </button>
          
          {openSections.price && (
            <div className="space-y-4 pl-6">
              <div className="space-y-2">
                <label className="block text-sm text-white/80">Minimum Price</label>
                <input
                  type="range"
                  min={filterOptions.priceRange?.min || 0}
                  max={filterOptions.priceRange?.max || 1000000}
                  value={filters.minPrice || filterOptions.priceRange?.min || 0}
                  onChange={(e) => updateFilters({ minPrice: parseInt(e.target.value) })}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="text-sm text-blue-400">
                  {formatPrice(filters.minPrice || filterOptions.priceRange?.min || 0)}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm text-white/80">Maximum Price</label>
                <input
                  type="range"
                  min={filterOptions.priceRange?.min || 0}
                  max={filterOptions.priceRange?.max || 1000000}
                  value={filters.maxPrice || filterOptions.priceRange?.max || 1000000}
                  onChange={(e) => updateFilters({ maxPrice: parseInt(e.target.value) })}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="text-sm text-blue-400">
                  {formatPrice(filters.maxPrice || filterOptions.priceRange?.max || 1000000)}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sort Options */}
        <div className="space-y-3">
          <button
            onClick={() => toggleSection('sort')}
            className="flex items-center justify-between w-full text-white hover:text-blue-400 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span className="font-medium">Sort By</span>
            </div>
            <ChevronDown className={`w-4 h-4 transform transition-transform ${openSections.sort ? 'rotate-180' : ''}`} />
          </button>
          
          {openSections.sort && (
            <div className="space-y-2 pl-6">
              {(filterOptions.sortOptions || []).map((option) => {
                const isSelected = filters.sortBy === option.value || 
                  (filters.sortBy === option.value.replace('_desc', '') && filters.sortOrder === 'desc');
                
                return (
                  <label key={option.value} className="flex items-center space-x-2 cursor-pointer group">
                    <input
                      type="radio"
                      name="sort"
                      checked={isSelected}
                      onChange={() => {
                        const isDesc = option.value.includes('_desc');
                        const sortBy = option.value.replace('_desc', '');
                        updateFilters({ 
                          sortBy: sortBy as any,
                          sortOrder: isDesc ? 'desc' : 'asc'
                        });
                      }}
                      className="w-4 h-4 text-blue-500 bg-white/10 border-white/30 focus:ring-blue-500 focus:ring-2"
                    />
                    <span className="text-white/80 group-hover:text-white transition-colors">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;