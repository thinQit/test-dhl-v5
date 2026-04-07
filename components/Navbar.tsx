'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, PackageSearch, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  logoText?: string;
  links?: NavLink[];
  trackingHref?: string;
  contactHref?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function Navbar({
  logoText = 'DHL Express',
  links = [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Team', href: '#team' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Contact', href: '#contact' },
  ],
  trackingHref = '#tracking',
  contactHref = '#contact',
  ctaText = 'Get a Quote',
  ctaHref = '#contact',
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-primary/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="text-xl font-bold text-foreground font-sans">
          {logoText}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-medium text-foreground transition-colors hover:text-secondary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={trackingHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-secondary"
          >
            <PackageSearch className="h-4 w-4" />
            Tracking
          </Link>
          <Link
            href={contactHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-secondary"
          >
            <Phone className="h-4 w-4" />
            Contact
          </Link>
          <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-lg px-5">
            <Link href={ctaHref}>{ctaText}</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={cn(
          'overflow-hidden border-t border-border bg-primary/95 transition-all duration-300 md:hidden',
          open ? 'max-h-96' : 'max-h-0'
        )}
      >
        <div className="space-y-3 px-4 py-4">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="block font-medium text-foreground transition-colors hover:text-secondary"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link href={trackingHref} className="mb-2 inline-flex items-center gap-2 text-sm text-foreground hover:text-secondary">
              <PackageSearch className="h-4 w-4" />
              Tracking
            </Link>
            <Link href={contactHref} className="mb-4 block items-center gap-2 text-sm text-foreground hover:text-secondary">
              <Phone className="mr-2 inline h-4 w-4" />
              Contact
            </Link>
            <Button asChild className="w-full rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/90">
              <Link href={ctaHref}>{ctaText || "Get a Quote"}</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
