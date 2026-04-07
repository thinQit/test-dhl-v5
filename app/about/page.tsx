export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import AboutSplit from '@/components/AboutSplit'
import FeaturesGrid from '@/components/FeaturesGrid'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function AboutPage() {
  return (
    <main className="pt-20">
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Built for global trade—designed for business outcomes."
          subtitle="DHL Express supports international shipping with time-definite services, customs expertise, and operational visibility."
          primaryCta={{ label: 'Explore services', href: '/services' }}
          secondaryCta={{ label: 'Contact', href: '/contact' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576884/site-images/corporate/10347510.jpg"
        />
      </div>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-muted py-20 md:py-24">
          <AboutSplit />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-background py-20 md:py-24">
          <FeaturesGrid
            headline="Our approach: simplify the complex parts of shipping."
            subheadline="International shipping has many variables. We focus on documentation, lane planning, and exception handling."
            features={[
              { icon: 'CheckSquare', title: 'Documentation playbooks', description: 'Invoice templates and customs checklists.' },
              { icon: 'Map', title: 'Lane-based planning', description: 'Service-level strategy by destination and urgency.' },
              { icon: 'BellRing', title: 'Exception workflows', description: 'Tracking events routed to the right team quickly.' },
            ]}
          />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up py-20 md:py-24">
          <CTABanner />
        </div>
      </ScrollReveal>
    </main>
  )
}
