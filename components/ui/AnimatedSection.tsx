'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  duration?: number
  once?: boolean
}

export default function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = 'up',
  duration = 0.9,
  once = true,
}: AnimatedSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: '-60px' })

  const initialState = {
    opacity: 0,
    ...(direction === 'up' && { y: 44 }),
    ...(direction === 'down' && { y: -44 }),
    ...(direction === 'left' && { x: 44 }),
    ...(direction === 'right' && { x: -44 }),
  }

  const animatedState = {
    opacity: 1,
    y: 0,
    x: 0,
  }

  return (
    <motion.div
      ref={ref}
      initial={initialState}
      animate={isInView ? animatedState : initialState}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
