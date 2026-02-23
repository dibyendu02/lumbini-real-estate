'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { NAV_LINKS, BRAND } from '@/lib/constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const id = href.replace('#', '')
    setActiveSection(id)
    const el = document.getElementById(id)
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-dark/95 backdrop-blur-md border-b border-dark-border'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex items-center justify-between h-18 lg:h-20">
            {/* Logo */}
            <Link
              href="#home"
              onClick={() => handleNavClick('#home')}
              className="flex flex-col items-start group"
            >
              <span className="font-serif text-luxury-cream text-xl leading-none tracking-tight group-hover:text-gold transition-colors duration-300">
                Lumbini
              </span>
              <span className="font-sans text-gold text-[9px] uppercase tracking-widest-3 leading-none mt-1">
                Real Estate
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {NAV_LINKS.map((link) => {
                const id = link.href.replace('#', '')
                const isActive = activeSection === id
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`relative font-sans text-[11px] uppercase tracking-widest-2 transition-colors duration-300 pb-0.5 ${
                      isActive ? 'text-gold' : 'text-luxury-muted hover:text-luxury-cream'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute -bottom-0.5 left-0 right-0 h-px bg-gold"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </button>
                )
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-5">
              <a
                href="tel:+977014000000"
                className="flex items-center gap-2 text-luxury-muted hover:text-gold transition-colors duration-300"
              >
                <Phone size={13} />
                <span className="font-sans text-[11px] tracking-wider">+977 01-4XXXXXX</span>
              </a>
              <motion.button
                onClick={() => handleNavClick('#contact')}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gold text-dark font-sans text-[10px] uppercase tracking-widest-2 font-medium px-6 py-2.5 hover:bg-gold-light transition-colors duration-300"
              >
                Enquire Now
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-luxury-cream"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-dark/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm z-50 bg-dark-2 border-l border-dark-border flex flex-col lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 h-18 border-b border-dark-border">
              <span className="font-serif text-luxury-cream text-lg">Menu</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 flex items-center justify-center text-luxury-muted hover:text-luxury-cream"
              >
                <X size={18} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 px-8 py-10 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left py-4 border-b border-dark-border/60 font-sans text-sm text-luxury-muted hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            {/* Bottom CTA */}
            <div className="px-8 py-8 border-t border-dark-border">
              <button
                onClick={() => handleNavClick('#contact')}
                className="w-full bg-gold text-dark font-sans text-[11px] uppercase tracking-widest-2 font-medium py-4 hover:bg-gold-light transition-colors duration-300"
              >
                Enquire Now
              </button>
              <div className="flex items-center justify-center gap-2 mt-5 text-luxury-muted">
                <Phone size={12} />
                <span className="font-sans text-xs">+977 01-4XXXXXX</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
