'use client'

import React from 'react'
import { Zap, Shield, CreditCard, Headphones } from 'lucide-react'
import type { Feature } from '@/types'

const Features: React.FC = () => {
  const features: Feature[] = [
    {
      icon: 'Zap',
      title: 'Proses Cepat',
      description: 'Top up diproses dalam hitungan detik setelah pembayaran berhasil',
    },
    {
      icon: 'Shield',
      title: 'Aman & Terpercaya',
      description: 'Sistem keamanan tingkat tinggi untuk melindungi data dan transaksi',
    },
    {
      icon: 'CreditCard',
      title: 'Berbagai Metode Pembayaran',
      description: 'Mendukung berbagai metode pembayaran mulai dari e-wallet hingga bank',
    },
    {
      icon: 'Headphones',
      title: 'Customer Support 24/7',
      description: 'Tim support siap membantu kamu kapan saja',
    },
  ]

  const getIcon = (iconName: string) => {
    const icons = {
      Zap: Zap,
      Shield: Shield,
      CreditCard: CreditCard,
      Headphones: Headphones,
    }
    const IconComponent = icons[iconName as keyof typeof icons] || Zap
    return <IconComponent size={40} />
  }

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Mengapa Pilih GameTop?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center p-6"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center text-white">
                {getIcon(feature.icon)}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features