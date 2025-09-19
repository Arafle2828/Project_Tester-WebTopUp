'use client'

import React from 'react'
import type { Step } from '@/types'

const HowTo: React.FC = () => {
  const steps: Step[] = [
    {
      number: 1,
      title: 'Pilih Game',
      description: 'Pilih game yang ingin kamu top up dari daftar game yang tersedia',
    },
    {
      number: 2,
      title: 'Masukkan ID',
      description: 'Masukkan ID game atau username sesuai dengan platform game',
    },
    {
      number: 3,
      title: 'Pilih Nominal',
      description: 'Pilih nominal top up yang sesuai dengan kebutuhan kamu',
    },
    {
      number: 4,
      title: 'Bayar',
      description: 'Pilih metode pembayaran dan selesaikan transaksi',
    },
  ]

  return (
    <section id="how-to" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Cara Top Up
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ikuti langkah mudah ini untuk melakukan top up game favoritmu dengan cepat dan aman
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="text-center group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Step Number */}
              <div className="relative mb-6">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary-500 to-secondary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {step.number}
                </div>
                
                {/* Connector Line (except for last step) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary-200 to-secondary-200 transform -translate-x-8">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-primary-400 rounded-full"></div>
                  </div>
                )}
              </div>

              {/* Step Content */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-4 bg-gray-100 rounded-full px-6 py-3">
            <span className="text-gray-600">Masih ada pertanyaan?</span>
            <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
              Hubungi Support
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowTo