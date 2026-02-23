'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { PROVINCES } from '@/lib/data'

export default function Projects() {
  return (
    <section id="projects" className="py-28 lg:py-36 bg-dark-2 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="mb-20">
          <SectionHeader
            eyebrow="Our Reach"
            title={`Projects Across\nAll of Nepal`}
            subtitle="From the Terai plains to the high Himalayan foothills — our developments span five provinces, bringing premium living to every corner of Nepal."
            titleClassName="text-display-sm whitespace-pre-line"
          />
        </div>

        {/* Province grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROVINCES.map((province, index) => (
            <motion.article
              key={province.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden cursor-pointer ${
                index === 1 ? 'md:row-span-2' : ''
              }`}
              style={{ minHeight: index === 1 ? '580px' : '320px' }}
            >
              {/* Background image */}
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={province.image}
                  alt={province.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </motion.div>

              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent" />
              <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/10 transition-colors duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                {/* Highlight pill */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  className="inline-flex items-center w-fit mb-4"
                >
                  <span className="bg-gold/15 border border-gold/30 text-gold font-sans text-[9px] uppercase tracking-widest-2 px-3 py-1 backdrop-blur-sm">
                    {province.highlight}
                  </span>
                </motion.div>

                <p className="font-sans text-luxury-faint text-[10px] uppercase tracking-widest-2 mb-2">
                  {province.region}
                </p>

                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-luxury-cream text-2xl leading-tight group-hover:text-gold transition-colors duration-400 mb-2">
                      {province.name}
                    </h3>
                    <p className="font-sans text-luxury-muted text-xs leading-relaxed max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-400 transform translate-y-2 group-hover:translate-y-0">
                      {province.description}
                    </p>
                  </div>

                  <motion.div
                    className="flex-shrink-0 w-10 h-10 border border-white/20 group-hover:border-gold flex items-center justify-center text-white/50 group-hover:text-gold transition-all duration-300"
                    whileHover={{ rotate: 45 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowUpRight size={16} />
                  </motion.div>
                </div>

                {/* Project count */}
                <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-gold text-xl font-medium">
                      {province.projectCount}
                    </span>
                    <span className="font-sans text-luxury-muted text-[10px] uppercase tracking-widest-2">
                      Active Projects
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-0.5 w-4 ${i === 0 ? 'bg-gold' : 'bg-white/20'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
