export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import TrackingForm from '@/components/TrackingForm'
import FeaturesGrid from '@/components/FeaturesGrid'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function TrackingPage() {
  return (
    <main className="pt-20">
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Track your shipment in seconds."
          subtitle="Enter your tracking number to see the latest scan events, delivery estimate, and proof of delivery when available."
          primaryCta={{ label: 'Track now', href: '#tracking-form' }}
          secondaryCta={{ label: 'Need help?', href: '/contact' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576887/site-images/corporate/16553906.jpg"
        />
      </div>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-muted py-20 md:py-24">
          <TrackingForm />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-background py-20 md:py-24">
          <FeaturesGrid
            headline="Tracking that reduces exceptions."
            subheadline="Use milestone events to keep customers informed and route issues to the right team quickly."
            features={[
              { icon: 'Activity', title: 'Milestone visibility', description: 'Real-time scan events and status changes.' },
              { icon: 'ShieldCheck', title: 'Exception monitoring', description: 'Identify address or customs issues early.' },
              { icon: 'Link', title: 'Shareable links', description: 'Provide customer-facing tracking with confidence.' },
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
