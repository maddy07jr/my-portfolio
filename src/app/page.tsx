import Hero from '@/components/sections/hero'
import FeaturedProjects from '@/components/sections/featured-projects'
import TechStack from '@/components/sections/tech-stack'
import ContactCta from '@/components/sections/contact-cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <TechStack />
      <ContactCta />
    </>
  )
}
