import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { ProblemSection } from '@/components/problem-section'
import { ConceptSection } from '@/components/concept-section'
import { MenuSection } from '@/components/menu-section'
import { SpaceSection } from '@/components/space-section'
import { FlowSection } from '@/components/flow-section'
import { TherapistSection } from '@/components/therapist-section'
import { FaqSection } from '@/components/faq-section'
import { FinalCtaSection, SiteFooter } from '@/components/final-cta-section'
import { StickyCta } from '@/components/sticky-cta'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ProblemSection />
        <ConceptSection />
        <MenuSection />
        <SpaceSection />
        <FlowSection />
        <TherapistSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
      <StickyCta />
    </>
  )
}
