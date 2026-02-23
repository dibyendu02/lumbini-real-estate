'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'ghost' | 'gold'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

const variants = {
  primary: 'bg-gold text-dark hover:bg-gold-light border border-gold',
  outline: 'bg-transparent text-gold border border-gold hover:bg-gold hover:text-dark',
  ghost: 'bg-transparent text-luxury-cream border border-luxury-faint hover:border-gold hover:text-gold',
  gold: 'bg-transparent text-gold border-b border-gold hover:border-gold-light hover:text-gold-light pb-0.5',
}

const sizes = {
  sm: 'px-5 py-2.5 text-xs tracking-widest-2',
  md: 'px-8 py-3.5 text-xs tracking-widest-2',
  lg: 'px-10 py-4 text-sm tracking-widest-2',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const baseClasses = `
    inline-flex items-center justify-center gap-2
    font-sans font-medium uppercase
    transition-all duration-500 ease-luxury
    focus:outline-none focus:ring-1 focus:ring-gold focus:ring-offset-1 focus:ring-offset-dark
    disabled:opacity-40 disabled:cursor-not-allowed
    ${variants[variant]}
    ${sizes[size]}
    ${variant !== 'gold' ? 'rounded-none' : ''}
    ${className}
  `.trim()

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={baseClasses}>
          {children}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  )
}
