"use client";

import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

interface AboutSplitProps {
  title?: string;
  mission?: string;
  bullets?: string[];
  imageSrc?: string;
}

export default function AboutSplit({
  title = 'Driven by Speed. Built on Trust.',
  mission = 'DHL Express helps businesses move goods with confidence through optimized routes, smart customs support, and dependable delivery commitments.',
  bullets = [
    'Global network coverage across key trade lanes',
    'Dedicated account support for business clients',
    'Data-backed performance with SLA visibility',
    'Sustainable shipping options and route efficiency',
  ],
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576902/site-images/corporate/15371559.jpg',
}: Partial<AboutSplitProps>) {
  return (
    <section id="about" className="bg-[#F5F5F5] py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:items-center md:px-6">
        <div className="overflow-hidden rounded-xl">
          <Image src={imageSrc} alt="DHL logistics operations team" width={1200} height={800} unoptimized className="h-full w-full object-cover" />
        </div>
        <div>
          <h2 className="font-sans text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
          <p className="mt-4 text-[#333333]/80">{mission}</p>
          <ul className="mt-6 space-y-3">
            {bullets.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#333333]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#D40511]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
