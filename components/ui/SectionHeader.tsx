'use client'

import AnimatedSection from './AnimatedSection'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
  titleClassName = '',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <AnimatedSection delay={0}>
          <p className="text-gold font-sans text-[10px] uppercase tracking-widest-3 mb-4 flex items-center gap-3">
            <span className="block w-8 h-px bg-gold opacity-60" />
            {eyebrow}
            {align === 'center' && <span className="block w-8 h-px bg-gold opacity-60" />}
          </p>
        </AnimatedSection>
      )}
      <AnimatedSection delay={0.1}>
        <h2 className={`font-serif text-luxury-cream leading-tight ${titleClassName || 'text-display-sm md:text-heading lg:text-display-sm'}`}>
          {title}
        </h2>
      </AnimatedSection>
      {subtitle && (
        <AnimatedSection delay={0.2}>
          <p className={`mt-5 font-sans text-luxury-muted leading-relaxed max-w-xl ${align === 'center' ? 'mx-auto' : ''}`}>
            {subtitle}
          </p>
        </AnimatedSection>
      )}
    </div>
  )
}
