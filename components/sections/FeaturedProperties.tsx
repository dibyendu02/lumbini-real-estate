'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import PropertyCard from '@/components/ui/PropertyCard'
import SectionHeader from '@/components/ui/SectionHeader'
import Button from '@/components/ui/Button'
import { PROPERTIES } from '@/lib/data'

export default function FeaturedProperties() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollRef.current
    if (!container) return
    const scrollAmount = 420
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section id="properties" className="py-28 lg:py-36 bg-dark overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <SectionHeader
            eyebrow="Curated Collection"
            title={`Exceptional Properties\nAcross Nepal`}
            subtitle="Discover our hand-picked selection of premium residential and investment properties in Nepal's most desirable locations."
            titleClassName="text-display-sm lg:text-[2.75rem] whitespace-pre-line"
          />

          <div className="flex items-center gap-4 lg:flex-shrink-0">
            {/* Scroll controls */}
            <div className="flex gap-2">
              <motion.button
                onClick={() => scroll('left')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 border border-dark-border flex items-center justify-center text-luxury-muted hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="Scroll left"
              >
                <ArrowLeft size={16} />
              </motion.button>
              <motion.button
                onClick={() => scroll('right')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 border border-dark-border flex items-center justify-center text-luxury-muted hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="Scroll right"
              >
                <ArrowRight size={16} />
              </motion.button>
            </div>
            <Button variant="outline" size="sm" href="#contact">
              View All
            </Button>
          </div>
        </div>

        {/* Properties horizontal scroll */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {PROPERTIES.map((property, index) => (
            <div
              key={property.id}
              className="flex-shrink-0 w-[340px] md:w-[380px] snap-start"
            >
              <PropertyCard property={property} index={index} />
            </div>
          ))}
        </div>

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 pt-10 border-t border-dark-border grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: '2,400+', label: 'Properties Sold' },
            { number: '15+', label: 'Years Experience' },
            { number: '5', label: 'Provinces Covered' },
            { number: '98%', label: 'Client Satisfaction' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="text-center md:text-left"
            >
              <p className="font-serif text-gold text-3xl md:text-4xl font-medium mb-1">
                {stat.number}
              </p>
              <p className="font-sans text-luxury-muted text-xs uppercase tracking-widest-2">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
