import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'GameTop - Top Up Game Terpercaya',
  description: 'Platform top up game terpercaya dengan proses cepat dan aman. Mendukung Mobile Legends, Free Fire, PUBG Mobile, Valorant, dan game populer lainnya.',
  keywords: 'top up game, mobile legends, free fire, pubg mobile, valorant, genshin impact, clash of clans, diamond, uc, vp',
  authors: [{ name: 'GameTop Team' }],
  openGraph: {
    title: 'GameTop - Top Up Game Terpercaya',
    description: 'Platform top up game terpercaya dengan proses cepat dan aman',
    url: 'https://gametop.com',
    siteName: 'GameTop',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'GameTop - Top Up Game Platform',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GameTop - Top Up Game Terpercaya',
    description: 'Platform top up game terpercaya dengan proses cepat dan aman',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}