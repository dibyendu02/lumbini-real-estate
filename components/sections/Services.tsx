'use client'

import { motion } from 'framer-motion'
import {
  Building2,
  Map,
  TrendingUp,
  Landmark,
  KeyRound,
  ArrowUpRight,
} from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { SERVICES } from '@/lib/data'

const ICON_MAP: Record<string, React.ElementType> = {
  Building2,
  Map,
  TrendingUp,
  Landmark,
  KeyRound,
}

export default function Services() {
  return (
    <section id="services" className="py-28 lg:py-36 bg-dark overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-20">
          <SectionHeader
            eyebrow="What We Offer"
            title={`Full-Spectrum Real\nEstate Services`}
            subtitle="From your first inquiry to final handover — we provide expert guidance at every stage of your property journey."
            titleClassName="text-display-sm whitespace-pre-line"
          />
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-dark-border">
          {SERVICES.map((service, index) => {
            const IconComponent = ICON_MAP[service.icon]
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group relative bg-dark p-10 lg:p-12 cursor-default overflow-hidden"
              >
                {/* Hover fill */}
                <motion.div
                  className="absolute inset-0 bg-dark-card"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Gold border reveal on hover */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-px bg-gold"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-8">
                    <div className="w-12 h-12 border border-dark-border flex items-center justify-center text-gold group-hover:border-gold/40 transition-colors duration-400">
                      {IconComponent && <IconComponent size={20} strokeWidth={1.5} />}
                    </div>
                  </div>

                  {/* Index */}
                  <p className="font-sans text-[10px] text-luxury-faint uppercase tracking-widest-3 mb-4">
                    0{index + 1}
                  </p>

                  {/* Title */}
                  <h3 className="font-serif text-luxury-cream text-xl mb-4 group-hover:text-gold transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-luxury-muted text-sm leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Arrow */}
                  <div className="flex items-center gap-2 text-luxury-faint group-hover:text-gold transition-colors duration-300">
                    <span className="font-sans text-[10px] uppercase tracking-widest-2">Learn More</span>
                    <motion.div
                      whileHover={{ x: 3, y: -3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowUpRight size={13} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          })}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-dark-card p-10 lg:p-12 flex flex-col justify-between"
          >
            <div>
              <p className="font-sans text-[10px] text-gold uppercase tracking-widest-3 mb-4 flex items-center gap-3">
                <span className="block w-6 h-px bg-gold" />
                Personalised Advisory
              </p>
              <h3 className="font-serif text-luxury-cream text-xl leading-snug mb-4">
                Not sure which service you need?
              </h3>
              <p className="font-sans text-luxury-muted text-sm leading-relaxed">
                Our advisors will listen to your goals and guide you toward the right solution — completely obligation-free.
              </p>
            </div>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 mt-10 bg-gold text-dark font-sans text-[11px] uppercase tracking-widest-2 font-medium px-6 py-3.5 w-fit transition-colors duration-300 hover:bg-gold-light"
            >
              Book a Consultation
              <ArrowUpRight size={13} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
