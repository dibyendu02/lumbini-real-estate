'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Search, ChevronDown } from 'lucide-react'
import { HERO_IMAGES } from '@/lib/constants'

const SEARCH_TABS = ['Buy', 'Rent', 'Sell', 'Agents'] as const
type SearchTab = typeof SEARCH_TABS[number]

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0)
  const [activeTab, setActiveTab] = useState<SearchTab>('Buy')
  const [searchValue, setSearchValue] = useState('')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const scrollToContent = useCallback(() => {
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden pt-18 lg:pt-20">
      {/* Background Images */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_IMAGES[currentImage]}
            alt="Luxury property"
            fill
            priority
            quality={90}
            className="object-cover object-center"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlays */}
      <div className="absolute inset-0 bg-dark/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/60 via-transparent to-transparent" />

      {/* Image indicators */}
      <div className="absolute bottom-32 right-8 md:right-16 flex flex-col gap-1.5 z-10">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentImage(i)}
            className={`block transition-all duration-500 rounded-full ${
              i === currentImage
                ? 'w-px h-6 bg-gold'
                : 'w-px h-2 bg-white/30 hover:bg-white/60'
            }`}
            aria-label={`View image ${i + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="block w-10 h-px bg-gold" />
            <p className="text-gold font-sans text-[10px] uppercase tracking-widest-3">
              Nepal&apos;s Premium Property Partner
            </p>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-luxury-cream leading-[1.05] tracking-tight mb-6"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.25rem)' }}
          >
            Find a Home
            <br />
            <span className="text-gold">That Suits</span>
            <br />
            Your Lifestyle.
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-luxury-muted text-base md:text-lg leading-relaxed mb-12 max-w-lg"
          >
            Lumbini Real Estate brings you exceptional properties across Nepal —
            from the Kathmandu Valley to the Himalayan foothills and beyond.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="bg-dark/80 backdrop-blur-md border border-white/10 max-w-2xl"
          >
            {/* Tabs */}
            <div className="flex border-b border-white/8">
              {SEARCH_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="relative flex-1 py-3.5 font-sans text-[11px] uppercase tracking-widest-2 transition-colors duration-300"
                >
                  <span
                    className={
                      activeTab === tab
                        ? 'text-gold'
                        : 'text-luxury-muted hover:text-luxury-cream'
                    }
                  >
                    {tab}
                  </span>
                  {activeTab === tab && (
                    <motion.div
                      layoutId="hero-tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-px bg-gold"
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="flex items-center gap-4 p-4">
              <Search size={16} className="text-luxury-faint flex-shrink-0 ml-2" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder={
                  activeTab === 'Buy'
                    ? 'Search by location, district or property type...'
                    : activeTab === 'Rent'
                    ? 'Search rental properties...'
                    : activeTab === 'Sell'
                    ? 'Enter your property location...'
                    : 'Find an agent by name or location...'
                }
                className="flex-1 bg-transparent font-sans text-sm text-luxury-cream placeholder:text-luxury-faint focus:outline-none"
              />
              <motion.button
                whileHover={{ backgroundColor: 'rgba(228, 200, 143, 1)' }}
                whileTap={{ scale: 0.97 }}
                className="flex-shrink-0 bg-gold text-dark font-sans text-[11px] uppercase tracking-widest-2 font-medium px-6 py-2.5 transition-colors duration-300"
              >
                Search
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1.2 }}
        onClick={scrollToContent}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-luxury-faint hover:text-gold transition-colors duration-300"
        aria-label="Scroll to content"
      >
        <span className="font-sans text-[9px] uppercase tracking-widest-3">Explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  )
}
