'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { BedDouble, Bath, Maximize2, MapPin, ArrowUpRight } from 'lucide-react'
import type { Property } from '@/lib/data'

interface PropertyCardProps {
  property: Property
  index?: number
}

const BADGE_COLORS: Record<string, string> = {
  Featured: 'bg-gold/20 text-gold border-gold/30',
  New: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  Premium: 'bg-purple-500/15 text-purple-300 border-purple-500/25',
  Exclusive: 'bg-rose-500/15 text-rose-300 border-rose-500/25',
}

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-dark-card border border-dark-border overflow-hidden cursor-pointer"
    >
      {/* Image container */}
      <div className="relative h-64 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/10 to-transparent" />
        </motion.div>

        {/* Badge */}
        {property.badge && (
          <div
            className={`absolute top-4 left-4 px-3 py-1 text-[10px] font-sans font-medium tracking-widest-2 uppercase border backdrop-blur-sm ${BADGE_COLORS[property.badge] || BADGE_COLORS.Featured}`}
          >
            {property.badge}
          </div>
        )}

        {/* Price tag overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            <p className="text-gold font-serif text-xl font-medium leading-none">
              {property.price}
            </p>
            {property.priceNote && (
              <p className="text-luxury-muted text-[10px] font-sans tracking-wider uppercase mt-1">
                {property.priceNote}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="text-[10px] font-sans text-gold uppercase tracking-widest-2 mb-1.5">
              {property.type}
            </p>
            <h3 className="font-serif text-luxury-cream text-lg leading-tight group-hover:text-gold transition-colors duration-300">
              {property.title}
            </h3>
          </div>
          <motion.div
            className="flex-shrink-0 w-8 h-8 border border-dark-border flex items-center justify-center text-luxury-faint group-hover:border-gold group-hover:text-gold transition-all duration-300"
            whileHover={{ rotate: 45 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowUpRight size={14} />
          </motion.div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 mb-5">
          <MapPin size={12} className="text-luxury-faint flex-shrink-0" />
          <p className="text-luxury-muted text-xs font-sans">{property.location}</p>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-border mb-4" />

        {/* Stats */}
        <div className="flex items-center gap-5">
          {property.beds && (
            <div className="flex items-center gap-1.5 text-luxury-muted">
              <BedDouble size={13} />
              <span className="text-xs font-sans">{property.beds} Beds</span>
            </div>
          )}
          {property.baths && (
            <div className="flex items-center gap-1.5 text-luxury-muted">
              <Bath size={13} />
              <span className="text-xs font-sans">{property.baths} Baths</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-luxury-muted ml-auto">
            <Maximize2 size={12} />
            <span className="text-xs font-sans">{property.area}</span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
