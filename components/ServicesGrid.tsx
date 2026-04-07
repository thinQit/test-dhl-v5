'use client';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Globe, Truck, PackageSearch, ShieldCheck, Clock3, Warehouse, LucideIcon } from 'lucide-react';

interface ServiceItem {
  title: string;
  description: string;
  highlight: string;
  icon: string;
}

interface ServicesGridProps {
  title?: string;
  subtitle?: string;
  services?: ServiceItem[];
}

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Truck,
  PackageSearch,
  ShieldCheck,
  Clock3,
  Warehouse,
};

export default function ServicesGrid({
  title = 'Shipping & Logistics Services',
  subtitle = 'Reliable express delivery solutions tailored for modern DHL business clients.',
  services = [
    { title: 'International Express', description: 'Fast global delivery to 220+ countries.', highlight: 'Next-business-day lanes', icon: 'Globe' },
    { title: 'Domestic Priority', description: 'Time-definite domestic shipping with real-time scans.', highlight: 'Before 10:30 AM options', icon: 'Truck' },
    { title: 'Shipment Tracking', description: 'Milestone visibility and proactive delay alerts.', highlight: 'Live status updates', icon: 'PackageSearch' },
    { title: 'Secure Logistics', description: 'Chain-of-custody processes for sensitive freight.', highlight: 'Compliance-ready handling', icon: 'ShieldCheck' },
    { title: 'Scheduled Pickups', description: 'Daily pickup windows that fit your warehouse flow.', highlight: 'Flexible SLA windows', icon: 'Clock3' },
    { title: 'Fulfillment Support', description: 'Warehousing and last-mile orchestration for e-commerce.', highlight: 'Scalable peak season support', icon: 'Warehouse' },
  ],
}: Partial<ServicesGridProps>) {
  return (
    <section id="services" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 max-w-3xl">
          <h2 className="font-sans text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
          <p className="mt-4 text-[#333333]/80">{subtitle}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || PackageSearch;
            return (
              <Card
                key={service.title}
                className={cn(
                  'rounded-xl border border-black/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md'
                )}
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex rounded-lg bg-[#FFCC00]/30 p-3">
                    <Icon className="h-6 w-6 text-[#D40511]" />
                  </div>
                  <h3 className="mb-2 font-sans text-xl font-semibold text-[#333333]">{service.title}</h3>
                  <p className="mb-4 text-sm text-[#333333]/80">{service.description}</p>
                  <p className="text-sm font-medium text-[#D40511]">{service.highlight}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
