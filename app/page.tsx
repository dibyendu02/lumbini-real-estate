import Hero from '@/components/sections/Hero'
import FeaturedProperties from '@/components/sections/FeaturedProperties'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import Projects from '@/components/sections/Projects'
import Testimonials from '@/components/sections/Testimonials'
import CTA from '@/components/sections/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <About />
      <Services />
      <Projects />
      <Testimonials />
      <CTA />
    </>
  )
}
