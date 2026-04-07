export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ServicesGrid from '@/components/ServicesGrid'
import AboutSplit from '@/components/AboutSplit'
import TeamGrid from '@/components/TeamGrid'
import TestimonialsGrid from '@/components/TestimonialsGrid'
import CaseStudiesGrid from '@/components/CaseStudiesGrid'
import CTABanner from '@/components/CTABanner'
import ContactForm from '@/components/ContactForm'
import ScrollReveal from '@/components/ScrollReveal'

export default function HomePage() {
  return (
    <main className="pt-20">
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Ship worldwide with DHL Express speed—and visibility at every step."
          subtitle="Time-definite international delivery, customs expertise, and proactive tracking for businesses that can’t afford delays."
          primaryCta={{ label: 'Track a shipment', href: '/tracking' }}
          secondaryCta={{ label: 'Get a quote', href: '/pricing' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576902/site-images/corporate/15371559.jpg"
        />
      </div>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-muted py-20 md:py-24">
          <ServicesGrid />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-background py-20 md:py-24">
          <AboutSplit />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-muted py-20 md:py-24">
          <TeamGrid />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-background py-20 md:py-24">
          <TestimonialsGrid />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-muted py-20 md:py-24">
          <CaseStudiesGrid />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up py-20 md:py-24">
          <CTABanner />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-muted py-20 md:py-24">
          <ContactForm
            headline="Contact DHL Express for business shipping."
            subheadline="Tell us what you ship and where it’s going. We’ll respond within 1 business day with next steps and a recommended service level."
            contactInfo={[
              { icon: 'Phone', label: 'Business Sales', value: '+1 (800) 225-5345' },
              { icon: 'LifeBuoy', label: 'Operations & Tracking Help', value: '24/7 support options available' },
              { icon: 'Building2', label: 'Head Office', value: '1210 Logistics Way, Suite 400, New York, NY 10001' },
            ]}
          />
        </div>
      </ScrollReveal>
    </main>
  )
}
