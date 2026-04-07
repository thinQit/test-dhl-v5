"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
  rating: number;
}

interface TestimonialsGridProps {
  title?: string;
  testimonials?: Testimonial[];
  logos?: string[];
}

export default function TestimonialsGrid({
  title = 'What Business Clients Say',
  testimonials = [
    { quote: 'DHL helped us cut transit times by 22% on our EU lanes.', name: 'Elena Brooks', title: 'Supply Chain Director', company: 'Nova Retail Group', rating: 5 },
    { quote: 'Tracking transparency has improved our customer satisfaction significantly.', name: 'Rahul Menon', title: 'E-commerce Operations Lead', company: 'BlinkCart', rating: 5 },
    { quote: 'Their account team is proactive and incredibly responsive during peaks.', name: 'Sophie Lang', title: 'Logistics Manager', company: 'MedAxis', rating: 4 },
  ],
  logos = ['Nova Retail Group', 'BlinkCart', 'MedAxis', 'CloudForge Logistics'],
}: Partial<TestimonialsGridProps>) {
  return (
    <section className="bg-[#F5F5F5] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 font-sans text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name} className="rounded-xl border border-black/10 bg-white">
              <CardContent className="p-6">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={item.name + idx} className={idx < item.rating ? 'h-4 w-4 fill-[#FFCC00] text-[#FFCC00]' : 'h-4 w-4 text-gray-300'} />
                  ))}
                </div>
                <p className="mb-5 text-sm text-[#333333]/90">"{item.quote}"</p>
                <p className="font-semibold text-[#333333]">{item.name}</p>
                <p className="text-sm text-[#333333]/70">{item.title}, {item.company}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {logos.length > 0 && (
          <div className="mt-10 rounded-xl border border-black/10 bg-white p-5">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#333333]/70">
              {logos.map((logo) => (
                <span key={logo}>{logo}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
