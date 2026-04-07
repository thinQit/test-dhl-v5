export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ServicesGrid from '@/components/ServicesGrid'
import FeaturesGrid from '@/components/FeaturesGrid'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function ServicesPage() {
  return (
    <main className="pt-20">
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Services for every shipment—from documents to heavyweight."
          subtitle="Pick the right speed and handling for your destination, package profile, and customer promise."
          primaryCta={{ label: 'Get a quote', href: '/pricing' }}
          secondaryCta={{ label: 'Contact sales', href: '/contact' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576902/site-images/corporate/1181617.jpg"
        />
      </div>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-muted py-20 md:py-24">
          <ServicesGrid />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-background py-20 md:py-24">
          <FeaturesGrid
            headline="What you can ship and how we support it."
            subheadline="Clear service descriptions, recommended use cases, and operational notes for shipping teams."
            features={[
              { icon: 'Plane', title: 'Express Worldwide', description: 'International parcels and documents with dependable speed.' },
              { icon: 'Truck', title: 'Domestic Express', description: 'Fast domestic deliveries for urgent B2B workflows.' },
              { icon: 'Package', title: 'Freight & Heavyweight', description: 'Coordinated handling for larger, complex shipments.' },
              { icon: 'FileText', title: 'Customs & Trade Support', description: 'Documentation guidance to reduce border delays.' },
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
