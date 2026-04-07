export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import PricingTable from '@/components/PricingTable'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function PricingPage() {
  return (
    <main className="pt-20">
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Transparent pricing for business shipping."
          subtitle="Estimate costs by speed and shipment profile. For high volume, request a tailored rate card and pickup schedule."
          primaryCta={{ label: 'Request business rates', href: '/contact' }}
          secondaryCta={{ label: 'Track a shipment', href: '/tracking' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576912/site-images/corporate/10384120.jpg"
        />
      </div>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-muted py-20 md:py-24">
          <PricingTable
            headline="Choose the service level that matches your promise."
            subheadline="Three common tiers for planning and budgeting—then refine with a tailored quote for your lanes."
            tiers={[
              {
                name: 'Express Saver',
                price: '$39',
                period: 'from / shipment',
                description: 'Cost-effective express delivery for non-urgent international parcels.',
                features: ['End-to-end tracking', 'Delivery confirmation', 'Customs documentation guidance'],
                ctaLabel: 'Estimate Saver',
                ctaHref: '/contact',
              },
              {
                name: 'Express Worldwide',
                price: '$59',
                period: 'from / shipment',
                description: 'Time-definite international delivery for business-critical shipments.',
                features: ['Priority handling', 'Tracking milestones', 'Signature options'],
                ctaLabel: 'Estimate Worldwide',
                ctaHref: '/contact',
                highlighted: true,
              },
              {
                name: 'Time Critical',
                price: '$99',
                period: 'from / shipment',
                description: 'For urgent shipments requiring the fastest available routing and escalation support.',
                features: ['Fastest routing options', 'Exception escalation path', 'Dedicated coordination'],
                ctaLabel: 'Talk to specialist',
                ctaHref: '/contact',
              },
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
