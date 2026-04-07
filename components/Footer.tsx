"use client";

import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  companyName?: string;
  servicesLinks?: FooterLink[];
  toolsLinks?: FooterLink[];
  companyLinks?: FooterLink[];
  legalLinks?: FooterLink[];
  address?: string;
}

export default function Footer({
  companyName = 'DHL Express',
  servicesLinks = [
    { label: 'International Shipping', href: '#' },
    { label: 'Domestic Express', href: '#' },
    { label: 'Freight Services', href: '#' },
    { label: 'E-commerce Logistics', href: '#' },
  ],
  toolsLinks = [
    { label: 'Track Shipment', href: '#tracking' },
    { label: 'Schedule Pickup', href: '#' },
    { label: 'Rate Calculator', href: '#' },
    { label: 'Transit Times', href: '#' },
  ],
  companyLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#team' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Contact', href: '#contact' },
  ],
  legalLinks = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
  address = 'DHL Express Business Center, 121 Logistics Avenue, New York, NY 10001, United States',
}: Partial<FooterProps>) {
  return (
    <footer className="bg-[#F5F5F5] text-[#333333]">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <h3 className="mb-4 font-sans text-lg font-bold">{companyName}</h3>
            <p className="text-sm leading-6">{address}</p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Services</h4>
            <ul className="space-y-2 text-sm">
              {servicesLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-[#D40511]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Tools</h4>
            <ul className="space-y-2 text-sm">
              {toolsLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-[#D40511]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Company</h4>
            <ul className="space-y-2 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-[#D40511]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-black/10" />

        <div className="flex flex-col gap-3 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {companyName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            {legalLinks.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-[#D40511]">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
