'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
} from 'lucide-react'
import { NAV_LINKS, CONTACT_INFO, BRAND } from '@/lib/constants'

const SERVICES_LINKS = [
  'Property Buy & Sell',
  'Land Transactions',
  'Investment Consulting',
  'Housing Development',
  'Rental Management',
]

const SOCIAL = [
  { label: 'Facebook', Icon: Facebook, href: 'https://facebook.com' },
  { label: 'Instagram', Icon: Instagram, href: 'https://instagram.com' },
  { label: 'LinkedIn', Icon: Linkedin, href: 'https://linkedin.com' },
  { label: 'YouTube', Icon: Youtube, href: 'https://youtube.com' },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-dark-2 border-t border-dark-border">
      {/* Top bar */}
      <div className="border-b border-dark-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] text-luxury-faint uppercase tracking-widest-2">
            Nepal&apos;s Premium Property Partner — Est. {BRAND.estYear}
          </p>
          <div className="flex items-center gap-4">
            {SOCIAL.map(({ label, Icon, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 border border-dark-border flex items-center justify-center text-luxury-faint hover:border-gold hover:text-gold transition-all duration-300"
                aria-label={label}
              >
                <Icon size={13} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <button onClick={scrollToTop} className="flex flex-col items-start mb-6 group">
              <span className="font-serif text-luxury-cream text-2xl leading-none tracking-tight group-hover:text-gold transition-colors duration-300">
                Lumbini
              </span>
              <span className="font-sans text-gold text-[9px] uppercase tracking-widest-3 leading-none mt-1">
                Real Estate
              </span>
            </button>
            <p className="font-sans text-luxury-muted text-sm leading-relaxed mb-8 max-w-xs">
              Nepal&apos;s most trusted real estate consultancy — connecting people with exceptional
              properties across all seven provinces since {BRAND.estYear}.
            </p>
            <div className="flex items-center gap-2 text-luxury-faint">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="font-sans text-[10px] uppercase tracking-widest-2">
                Currently Accepting New Clients
              </span>
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <h4 className="font-sans text-[10px] text-gold uppercase tracking-widest-3 mb-6">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => {
                      const id = link.href.replace('#', '')
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="font-sans text-sm text-luxury-muted hover:text-gold transition-colors duration-300 flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-gold transition-all duration-300 overflow-hidden" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div>
            <h4 className="font-sans text-[10px] text-gold uppercase tracking-widest-3 mb-6">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {SERVICES_LINKS.map((service) => (
                <li key={service}>
                  <span className="font-sans text-sm text-luxury-muted hover:text-gold transition-colors duration-300 cursor-default flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-3 h-px bg-gold transition-all duration-300 overflow-hidden" />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="font-sans text-[10px] text-gold uppercase tracking-widest-3 mb-6">
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={13} className="text-gold flex-shrink-0 mt-0.5" />
                <span className="font-sans text-sm text-luxury-muted leading-snug">
                  {CONTACT_INFO.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={13} className="text-gold flex-shrink-0" />
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="font-sans text-sm text-luxury-muted hover:text-gold transition-colors duration-300"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={13} className="text-gold flex-shrink-0" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-sans text-sm text-luxury-muted hover:text-gold transition-colors duration-300 break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={13} className="text-gold flex-shrink-0" />
                <span className="font-sans text-sm text-luxury-muted">
                  {CONTACT_INFO.hours}
                </span>
              </li>
            </ul>

            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 mt-8 bg-gold text-dark font-sans text-[10px] uppercase tracking-widest-2 font-medium px-6 py-3 hover:bg-gold-light transition-colors duration-300"
            >
              Book Consultation
              <ArrowUpRight size={11} />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-[10px] text-luxury-faint">
            &copy; {new Date().getFullYear()} Lumbini Real Estate. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="font-sans text-[10px] text-luxury-faint hover:text-luxury-muted transition-colors duration-300 cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-luxury-faint/30">|</span>
            <span className="font-sans text-[10px] text-luxury-faint hover:text-luxury-muted transition-colors duration-300 cursor-pointer">
              Terms of Use
            </span>
            <span className="text-luxury-faint/30">|</span>
            <span className="font-sans text-[10px] text-luxury-faint hover:text-luxury-muted transition-colors duration-300 cursor-pointer">
              Sitemap
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
