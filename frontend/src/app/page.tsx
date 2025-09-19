import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Games from '@/components/Games'
import HowTo from '@/components/HowTo'
import Features from '@/components/Features'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Games />
      <HowTo />
      <Features />
      <Contact />
      <Footer />
    </main>
  )
}