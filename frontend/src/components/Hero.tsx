'use client'

import React from 'react'
import { Smartphone } from 'lucide-react'

const Hero: React.FC = () => {
  const scrollToGames = () => {
    const gamesSection = document.getElementById('games')
    gamesSection?.scrollIntoView({ behavior: 'smooth' })
  }

  const openTopUpModal = () => {
    // This will be implemented when we create the modal component
    console.log('Opening top up modal')
  }

  return (
    <section id="home" className="min-h-screen flex items-center gradient-bg text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full blur-xl animate-bounce-slow"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-white rounded-full blur-xl animate-bounce-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white rounded-full blur-xl animate-bounce-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-shadow animate-fade-in-up">
              Top Up Game <span className="block gradient-text">Mudah & Cepat</span>
            </h1>
            
            <p className="text-lg md:text-xl mb-8 text-gray-100 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Nikmati pengalaman top up game terbaik dengan proses yang aman, cepat, dan terpercaya. 
              Mendukung semua game populer dengan harga terjangkau.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <button 
                onClick={openTopUpModal}
                className="btn btn-primary px-8 py-4 text-lg font-semibold"
              >
                Mulai Top Up
              </button>
              <button 
                onClick={scrollToGames}
                className="btn btn-secondary px-8 py-4 text-lg font-semibold"
              >
                Lihat Game
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold mb-1">10K+</div>
                <div className="text-sm text-gray-200">Transaksi</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold mb-1">99%</div>
                <div className="text-sm text-gray-200">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold mb-1">24/7</div>
                <div className="text-sm text-gray-200">Support</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex justify-center lg:justify-end animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <div className="relative">
              <div className="w-80 h-80 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20 float">
                <Smartphone size={120} className="text-white/80" />
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                ML
              </div>
              <div className="absolute top-20 -left-6 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                FF
              </div>
              <div className="absolute bottom-16 -right-8 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                UC
              </div>
              <div className="absolute -bottom-2 left-8 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                VP
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-ping"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero