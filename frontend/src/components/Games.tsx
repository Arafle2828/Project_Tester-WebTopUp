'use client'

import React from 'react'
import { Crown, Flame, Star, Zap, Gem, Shield } from 'lucide-react'
import type { Game } from '@/types'

const Games: React.FC = () => {
  const games: Game[] = [
    {
      id: 'ml',
      name: 'Mobile Legends',
      icon: 'Flame',
      description: 'Diamond ML mulai dari 5.000',
      minPrice: 5000,
    },
    {
      id: 'ff',
      name: 'Free Fire',
      icon: 'Crown',
      description: 'Diamond FF mulai dari 3.000',
      minPrice: 3000,
    },
    {
      id: 'pubg',
      name: 'PUBG Mobile',
      icon: 'Star',
      description: 'UC PUBG mulai dari 10.000',
      minPrice: 10000,
    },
    {
      id: 'valorant',
      name: 'Valorant',
      icon: 'Zap',
      description: 'VP Valorant mulai dari 15.000',
      minPrice: 15000,
    },
    {
      id: 'genshin',
      name: 'Genshin Impact',
      icon: 'Gem',
      description: 'Genesis Crystal mulai dari 20.000',
      minPrice: 20000,
    },
    {
      id: 'coc',
      name: 'Clash of Clans',
      icon: 'Shield',
      description: 'Gems CoC mulai dari 8.000',
      minPrice: 8000,
    },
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