import './globals.css'
import { Inter, IBM_Plex_Sans } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-heading' })
const ibmPlexSans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-body' })

export const metadata = {
  title: 'DHL Express Logistics | International Shipping, Tracking & Business Rates',
  description:
    'DHL Express business shipping website with services, shipment tracking, pricing estimates, case studies, and a contact form for business inquiries.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${ibmPlexSans.variable} font-sans bg-background text-foreground`}>
        <Navbar
          logoText="DHL Express Logistics"
          links={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Tracking', href: '/tracking' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Case Studies', href: '/case-studies' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          trackingHref="/tracking"
          contactHref="/contact"
          ctaText="Track Shipment"
          ctaHref="/tracking"
        />
        {children}
        <Footer
          companyName="DHL Express Logistics"
          address="1210 Logistics Way, Suite 400, New York, NY 10001"
          servicesLinks={[
            { label: 'Express Worldwide', href: '/services#express-worldwide' },
            { label: 'Domestic Express', href: '/services#domestic-express' },
            { label: 'Freight & Heavyweight', href: '/services#freight' },
            { label: 'Customs Support', href: '/services#customs' },
          ]}
          toolsLinks={[
            { label: 'Tracking', href: '/tracking' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Service Guide', href: '/resources' },
          ]}
          companyLinks={[
            { label: 'About', href: '/about' },
            { label: 'Case Studies', href: '/case-studies' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
      </body>
    </html>
  )
}
