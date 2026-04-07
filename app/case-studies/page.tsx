export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import CaseStudiesGrid from '@/components/CaseStudiesGrid'
import GalleryMasonry from '@/components/GalleryMasonry'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function CaseStudiesPage() {
  return (
    <main className="pt-20">
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Case studies that prove shipping performance."
          subtitle="See how teams improve delivery predictability, reduce exceptions, and scale international lanes with repeatable operations."
          primaryCta={{ label: 'Request a consultation', href: '/contact' }}
          secondaryCta={{ label: 'See pricing', href: '/pricing' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576911/site-images/corporate/1181610.jpg"
        />
      </div>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-muted py-20 md:py-24">
          <CaseStudiesGrid />
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-background py-20 md:py-24">
          <GalleryMasonry
            headline="Inside high-performing shipping operations"
            subheadline="Snapshots of teams, facilities, and workflows behind reliable global delivery."
            images={[
              { url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576907/site-images/corporate/1251842.jpg', alt: 'Operations team in logistics center' },
              { url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576862/site-images/corporate/159839.jpg', alt: 'Warehouse process optimization' },
              { url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576896/site-images/corporate/12911251.jpg', alt: 'Global shipment packaging workflow' },
              { url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576867/site-images/corporate/1181619.jpg', alt: 'Team handling customs documentation' },
              { url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576866/site-images/corporate/12944978.jpg', alt: 'Delivery route planning desk' },
              { url: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576905/site-images/corporate/16291129.jpg', alt: 'Parcel sorting and dispatch line' },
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
