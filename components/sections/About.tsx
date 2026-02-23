'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'
import { CheckCircle2 } from 'lucide-react'

const HIGHLIGHTS = [
  'End-to-end property brokerage & advisory services',
  'Multi-province footprint across all regions of Nepal',
  'Specialist in Lumbini Province land & residential market',
  'NRN investment support with full legal documentation',
  'Transparent transactions with zero hidden charges',
]

export default function About() {
  return (
    <section id="about" className="py-28 lg:py-36 bg-dark-2 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <AnimatedSection direction="right" className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
                alt="Lumbini Real Estate — Premium Architecture"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-6 -right-6 lg:-right-10 bg-dark-card border border-dark-border p-7 shadow-card"
            >
              <p className="font-serif text-gold text-5xl font-medium mb-1">15+</p>
              <p className="font-sans text-luxury-muted text-[11px] uppercase tracking-widest-2">
                Years of
                <br />
                Excellence
              </p>
              <div className="mt-4 w-10 h-px bg-gold opacity-50" />
            </motion.div>

            {/* Decorative line accent */}
            <div className="absolute top-8 -left-4 w-px h-24 bg-gradient-to-b from-transparent via-gold/40 to-transparent hidden lg:block" />
          </AnimatedSection>

          {/* Text side */}
          <div className="flex flex-col gap-8">
            <AnimatedSection delay={0}>
              <p className="text-gold font-sans text-[10px] uppercase tracking-widest-3 flex items-center gap-3">
                <span className="block w-8 h-px bg-gold opacity-60" />
                About Lumbini Real Estate
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h2 className="font-serif text-luxury-cream text-display-sm leading-tight">
                Nepal&apos;s Most Trusted
                <span className="text-gold"> Property</span>
                <br />
                Consultancy.
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="font-sans text-luxury-muted leading-relaxed text-base">
                Founded in the heartland of Lumbini Province, we have grown into one of Nepal&apos;s
                most respected real estate firms — serving individual buyers, institutional investors,
                and the Nepali diaspora with equal dedication and expertise.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.25}>
              <p className="font-sans text-luxury-muted leading-relaxed text-base">
                Our multi-province presence spans from Koshi in the east to Sudurpashchim in
                the far west — providing unmatched local insight and national reach for every client.
              </p>
            </AnimatedSection>

            {/* Highlights */}
            <AnimatedSection delay={0.3}>
              <ul className="flex flex-col gap-3.5 mt-2">
                {HIGHLIGHTS.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.35 + i * 0.06 }}
                    className="flex items-start gap-3 font-sans text-sm text-luxury-muted"
                  >
                    <CheckCircle2 size={15} className="text-gold flex-shrink-0 mt-0.5" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection delay={0.5} className="mt-4">
              <div className="flex items-center gap-5">
                <Button variant="primary" size="lg" href="#contact">
                  Speak to an Expert
                </Button>
                <Button variant="gold" href="#services">
                  Our Services
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
