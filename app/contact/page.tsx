export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ContactForm from '@/components/ContactForm'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function ContactPage() {
  return (
    <main className="pt-20">
      <div className="animate-fade-in-up overflow-hidden bg-background">
        <HeroSpotlight
          title="Talk to DHL Express about business shipping."
          subtitle="Get help choosing service levels, setting up pickups, and improving customs readiness for your lanes."
          primaryCta={{ label: 'Send an inquiry', href: '#contact-form' }}
          secondaryCta={{ label: 'See services', href: '/services' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576881/site-images/corporate/11901335.jpg"
        />
      </div>
      <ScrollReveal>
        <div className="animate-fade-in-up bg-muted py-20 md:py-24">
          <ContactForm
            headline="Send us your shipping details."
            subheadline="The more you share, the faster we can recommend the right service and next steps."
            contactInfo={[
              { icon: 'Phone', label: 'Business Sales', value: '+1 (800) 225-5345' },
              { icon: 'Mail', label: 'Email', value: 'business.shipping@example.com' },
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
