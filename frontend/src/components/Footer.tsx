'use client'

import React from 'react'
import Link from 'next/link'
import { Gamepad2, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

const Footer: React.FC = () => {
  const gameLinks = [
    { name: 'Mobile Legends', href: '#' },
    { name: 'Free Fire', href: '#' },
    { name: 'PUBG Mobile', href: '#' },
    { name: 'Valorant', href: '#' },
  ]

  const helpLinks = [
    { name: 'Cara Top Up', href: '#how-to' },
    { name: 'FAQ', href: '#' },
    { name: 'Kontak', href: '#contact' },
    { name: 'Kebijakan Privasi', href: '#' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <Gamepad2 size={32} />
              <span className="text-2xl font-bold">GameTop</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Platform top up game terpercaya dengan proses cepat dan aman. 
              Melayani jutaan gamer di seluruh Indonesia.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Games Section */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Game</h4>
            <ul className="space-y-3">
              {gameLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Section */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Bantuan</h4>
            <ul className="space-y-3">
              {helpLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
            <div className="space-y-3 text-gray-400">
              <p>Email: support@gametop.com</p>
              <p>Phone: +62 812-3456-7890</p>
              <p>WhatsApp: +62 812-3456-7890</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; 2025 GameTop. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer