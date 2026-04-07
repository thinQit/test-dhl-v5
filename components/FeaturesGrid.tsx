"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { BarChart3, Briefcase, Globe, ShieldCheck, Sparkles, Users, Activity, Link, Truck, Package, FileText, Map } from 'lucide-react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesGridProps {
  badge?: string;
  headline: string;
  subheadline?: string;
  features: Feature[];
}

const iconMap: Record<string, React.ElementType> = { Activity, Link, Truck, Package, FileText, Map, 
  Sparkles,
  Globe,
  Shield: ShieldCheck,
  ShieldCheck,
  Briefcase,
  Users,
  BarChart3,
};

export default function FeaturesGrid({
  badge = 'Our Services',
  headline = 'Business Solutions Built for Growth',
  subheadline = 'From strategy to execution, we help organizations improve operations, reduce risk, and scale with confidence.',
  features = [
    { icon: 'Briefcase', title: 'Business Consulting', description: 'Practical advisory support to streamline operations and improve decision-making.' },
    { icon: 'BarChart3', title: 'Performance Analytics', description: 'Data-backed reporting that uncovers trends, risks, and new growth opportunities.' },
    { icon: 'Shield', title: 'Risk & Compliance', description: 'Structured governance frameworks that keep your business compliant and resilient.' },
    { icon: 'Globe', title: 'Market Expansion', description: 'Go-to-market planning and execution support for new regions and customer segments.' },
    { icon: 'Users', title: 'Team Enablement', description: 'Leadership coaching and workflow design to improve collaboration and accountability.' },
    { icon: 'Sparkles', title: 'Process Optimization', description: 'Continuous improvement initiatives that cut waste and increase delivery speed.' },
  ],
}: Partial<FeaturesGridProps>) {
  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          {badge && <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">{badge}</span>}
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="animate-fade-in-up mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(function (feature, index) {
            const Icon = iconMap[feature.icon] || Sparkles;
            return (
              <Card key={index} className="card-hover border border-border bg-card shadow-sm transition-all">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {React.createElement(Icon, { className: 'h-6 w-6' })}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
