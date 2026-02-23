'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { TESTIMONIALS } from '@/lib/data'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState<'left' | 'right'>('right')

  const next = useCallback(() => {
    setDirection('right')
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length)
  }, [])

  const prev = useCallback(() => {
    setDirection('left')
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 7000)
    return () => clearInterval(timer)
  }, [next])

  const slideVariants = {
    enter: (dir: 'left' | 'right') => ({
      opacity: 0,
      x: dir === 'right' ? 40 : -40,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: 'left' | 'right') => ({
      opacity: 0,
      x: dir === 'right' ? -40 : 40,
    }),
  }

  const testimonial = TESTIMONIALS[current]

  return (
    <section className="py-28 lg:py-36 bg-dark overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            eyebrow="Client Stories"
            title="What Our Clients Say"
            align="center"
            className="mb-20"
            titleClassName="text-display-sm"
          />

          {/* Testimonial card */}
          <div className="relative">
            {/* Quote mark */}
            <div className="absolute -top-8 left-0 text-gold/10">
              <Quote size={120} strokeWidth={1} />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                {/* Quote text */}
                <blockquote className="font-serif text-luxury-cream text-xl md:text-2xl leading-relaxed text-center mb-12">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex flex-col items-center gap-3">
                  {/* Monogram */}
                  <div className="w-14 h-14 bg-dark-card border border-dark-border flex items-center justify-center">
                    <span className="font-serif text-gold text-xl">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div className="text-center">
                    <p className="font-sans text-luxury-cream text-sm font-medium tracking-wide">
                      {testimonial.author}
                    </p>
                    <p className="font-sans text-luxury-muted text-xs mt-0.5">
                      {testimonial.role} &bull; {testimonial.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Gold divider */}
            <div className="flex items-center justify-center gap-4 mt-14">
              <div className="flex-1 max-w-[80px] h-px bg-dark-border" />
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > current ? 'right' : 'left')
                      setCurrent(i)
                    }}
                    className={`transition-all duration-500 rounded-full ${
                      i === current
                        ? 'w-6 h-0.5 bg-gold'
                        : 'w-1.5 h-1.5 bg-luxury-faint/50 hover:bg-luxury-muted'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex-1 max-w-[80px] h-px bg-dark-border" />
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-3 mt-10">
            <motion.button
              onClick={prev}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 border border-dark-border flex items-center justify-center text-luxury-muted hover:border-gold hover:text-gold transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={16} />
            </motion.button>
            <motion.button
              onClick={next}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 border border-dark-border flex items-center justify-center text-luxury-muted hover:border-gold hover:text-gold transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
