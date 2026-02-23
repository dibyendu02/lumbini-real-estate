'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { ArrowUpRight, Phone, Mail } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contact" className="relative py-32 lg:py-44 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury property"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-dark/82" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/60 to-dark/40" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-3xl">
          <AnimatedSection delay={0}>
            <p className="text-gold font-sans text-[10px] uppercase tracking-widest-3 flex items-center gap-3 mb-8">
              <span className="block w-8 h-px bg-gold opacity-60" />
              Start Your Journey
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h2 className="font-serif text-luxury-cream leading-tight mb-6"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}>
              Ready to Invest in
              <br />
              <span className="text-gold">Your Future Home?</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="font-sans text-luxury-muted text-base leading-relaxed max-w-xl mb-14">
              Whether you&apos;re buying your first home, expanding your investment portfolio, or
              selling a valued property — our expert consultants are ready to guide you every
              step of the way.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <motion.a
                href="tel:+977014000000"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3 bg-gold text-dark font-sans text-[11px] uppercase tracking-widest-2 font-medium px-9 py-4 transition-colors duration-300 hover:bg-gold-light"
              >
                <Phone size={14} />
                Contact an Agent
                <motion.div
                  className="ml-1"
                  whileHover={{ x: 3, y: -3 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowUpRight size={13} />
                </motion.div>
              </motion.a>

              <motion.a
                href="mailto:info@lumbinirealestate.com.np"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 bg-transparent text-luxury-cream border border-white/20 font-sans text-[11px] uppercase tracking-widest-2 font-medium px-9 py-4 transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <Mail size={14} />
                Send an Enquiry
              </motion.a>
            </div>
          </AnimatedSection>

          {/* Contact info row */}
          <AnimatedSection delay={0.45}>
            <div className="mt-16 pt-10 border-t border-white/8 flex flex-col sm:flex-row gap-8 sm:gap-16">
              <div>
                <p className="font-sans text-[9px] text-luxury-faint uppercase tracking-widest-3 mb-2">Phone</p>
                <p className="font-sans text-luxury-cream text-sm">+977 01-4XXXXXX</p>
              </div>
              <div>
                <p className="font-sans text-[9px] text-luxury-faint uppercase tracking-widest-3 mb-2">Email</p>
                <p className="font-sans text-luxury-cream text-sm">info@lumbinirealestate.com.np</p>
              </div>
              <div>
                <p className="font-sans text-[9px] text-luxury-faint uppercase tracking-widest-3 mb-2">Office</p>
                <p className="font-sans text-luxury-cream text-sm">Thamel, Kathmandu, Nepal</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
