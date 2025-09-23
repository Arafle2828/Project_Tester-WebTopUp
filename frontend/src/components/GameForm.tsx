'use client';

import React, { useState } from 'react';
import { Save, Upload, AlertCircle, CheckCircle } from 'lucide-react';
import ImageUpload from './ImageUpload';

interface UploadedFile {
  filename: string;
  original_name: string;
  size: number;
  url: string;
  full_url: string;
}

interface GameFormData {
  name: string;
  slug: string;
  description: string;
  category: string;
  publisher: string;
  min_price: number;
  max_price: number;
  popularity_score: number;
  icon: string;
}

const GameForm: React.FC = () => {
  const [formData, setFormData] = useState<GameFormData>({
    name: '',
    slug: '',
    description: '',
    category: '',
    publisher: '',
    min_price: 0,
    max_price: 0,
    popularity_score: 0,
    icon: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [uploadedImages, setUploadedImages] = useState<UploadedFile[]>([]);

  const categories = [
    'MOBA', 'RPG', 'FPS', 'Battle Royale', 'Strategy', 'Racing', 
    'Sports', 'Simulation', 'Puzzle', 'Action', 'Adventure', 'Other'
  ];

  const publishers = [
    'Moonton', 'Riot Games', 'Garena', 'Tencent', 'PUBG Corporation',
    'Valve', 'Epic Games', 'Blizzard', 'Supercell', 'Niantic', 'Other'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Auto-generate slug from name
    if (name === 'name') {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      
      setFormData(prev => ({
        ...prev,
        [name]: value,
        slug: slug
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: name.includes('price') || name === 'popularity_score' 
          ? parseInt(value) || 0 
          : value
      }));
    }
  };

  const handleImageUpload = (files: UploadedFile[]) => {
    setUploadedImages(files);
    
    // Use first uploaded image as icon
    if (files.length > 0) {
      setFormData(prev => ({
        ...prev,
        icon: files[0].url
      }));
    }
    
    setMessage({
      type: 'success',
      text: `${files.length} image(s) uploaded successfully!`
    });
  };

  const handleImageUploadError = (error: string) => {
    setMessage({
      type: 'error',
      text: `Upload error: ${error}`
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      // Validate required fields
      if (!formData.name || !formData.category || !formData.publisher) {
        throw new Error('Please fill in all required fields');
      }

      if (!formData.icon) {
        throw new Error('Please upload at least one image for the game');
      }

      const response = await fetch('http://localhost:8080/api/v1/games', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          is_active: true
        }),
      });

      const result = await response.json();

      if (result.success) {
        setMessage({
          type: 'success',
          text: 'Game created successfully!'
        });
        
        // Reset form
        setFormData({
          name: '',
          slug: '',
          description: '',
          category: '',
          publisher: '',
          min_price: 0,
          max_price: 0,
          popularity_score: 0,
          icon: '',
        });
        setUploadedImages([]);
      } else {
        throw new Error(result.message || 'Failed to create game');
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'An error occurred'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Add New Game</h1>
        <p className="text-gray-600">Fill in the game details and upload an image</p>
      </div>

      {/* Message */}
      {message && (
        <div className={`mb-6 p-4 rounded-lg flex items-center space-x-2 ${
          message.type === 'success' 
            ? 'bg-green-50 text-green-700 border border-green-200' 
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle className="h-5 w-5" />
          ) : (
            <AlertCircle className="h-5 w-5" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Game Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Mobile Legends"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Slug (URL-friendly name)
            </label>
            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="auto-generated from name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Category</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Publisher *
            </label>
            <select
              name="publisher"
              value={formData.publisher}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Publisher</option>
              {publishers.map(publisher => (
                <option key={publisher} value={publisher}>{publisher}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Price (IDR)
            </label>
            <input
              type="number"
              name="min_price"
              value={formData.min_price}
              onChange={handleInputChange}
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="5000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Maximum Price (IDR)
            </label>
            <input
              type="number"
              name="max_price"
              value={formData.max_price}
              onChange={handleInputChange}
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="1000000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Popularity Score (0-100)
            </label>
            <input
              type="number"
              name="popularity_score"
              value={formData.popularity_score}
              onChange={handleInputChange}
              min="0"
              max="100"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="85"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter game description..."
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Game Image *
          </label>
          <ImageUpload
            onUploadSuccess={handleImageUpload}
            onUploadError={handleImageUploadError}
            multiple={false}
            maxFiles={1}
            maxSize={5}
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => {
              setFormData({
                name: '',
                slug: '',
                description: '',
                category: '',
                publisher: '',
                min_price: 0,
                max_price: 0,
                popularity_score: 0,
                icon: '',
              });
              setUploadedImages([]);
              setMessage(null);
            }}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Reset
          </button>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 transition-colors"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Creating...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Create Game</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default GameForm;