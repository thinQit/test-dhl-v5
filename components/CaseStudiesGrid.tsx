"use client";

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface CaseStudy {
  title: string;
  challenge: string;
  solution: string;
  result: string;
  href: string;
}

interface CaseStudiesGridProps {
  title?: string;
  studies?: CaseStudy[];
}

export default function CaseStudiesGrid({
  title = 'Logistics Case Studies',
  studies = [
    { title: 'Scaling Cross-Border Fashion Delivery', challenge: 'High return rates and inconsistent delivery windows across 8 countries.', solution: 'Introduced multi-hub routing and improved customs pre-clearance workflows.', result: '18% faster delivery and 27% fewer support tickets.', href: '#' },
    { title: 'Medical Device Time-Critical Shipping', challenge: 'Strict delivery SLAs for temperature-sensitive products.', solution: 'Applied priority lanes and monitored chain-of-custody scans.', result: '99.2% on-time delivery in first quarter.', href: '#' },
    { title: 'B2B Spare Parts Distribution', challenge: 'Stockouts caused downtime for field service customers.', solution: 'Set up scheduled pickups and expedited domestic priority lanes.', result: '31% reduction in downtime incidents.', href: '#' },
  ],
}: Partial<CaseStudiesGridProps>) {
  return (
    <section id="case-studies" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 font-sans text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {studies.map((study) => (
            <Card key={study.title} className="rounded-xl border border-black/10">
              <CardContent className="p-6">
                <h3 className="mb-4 font-sans text-xl font-semibold text-[#333333]">{study.title}</h3>
                <p className="mb-2 text-sm"><span className="font-semibold">Challenge:</span> {study.challenge}</p>
                <p className="mb-2 text-sm"><span className="font-semibold">Solution:</span> {study.solution}</p>
                <p className="mb-5 text-sm"><span className="font-semibold">Result:</span> {study.result}</p>
                <Link href={study.href} className="inline-flex items-center gap-2 text-sm font-medium text-[#D40511]">
                  Read full case study <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
