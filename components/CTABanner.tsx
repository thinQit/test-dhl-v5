"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface CTABannerProps {
  title?: string;
  description?: string;
  bullets?: string[];
  ctaText?: string;
  ctaHref?: string;
}

export default function CTABanner({
  title = 'Ready to Optimize Your Shipping Operations?',
  description = 'Partner with DHL Express for dependable delivery, proactive tracking, and tailored logistics support.',
  bullets = ['Dedicated account manager', 'Flexible pickup and delivery windows', 'Transparent tracking and reporting'],
  ctaText = 'Request Business Consultation',
  ctaHref = '#contact',
}: Partial<CTABannerProps>) {
  return (
    <section className="bg-[#FFCC00] py-16">
      <div className="mx-auto max-w-7xl rounded-2xl border border-black/10 bg-[#FFCC00] px-6 py-10 md:px-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-sans text-3xl font-bold text-[#333333]">{title}</h2>
            <p className="mt-4 text-[#333333]/90">{description}</p>
            <ul className="mt-5 space-y-2">
              {bullets.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-[#333333]">
                  <Check className="h-4 w-4 text-[#D40511]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:text-right">
            <Button asChild className="rounded-lg bg-[#D40511] px-6 py-3 text-white hover:bg-[#b4030e]">
              <Link href={ctaHref}>{ctaText}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
