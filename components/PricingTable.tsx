'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

interface PricingTableProps {
  headline: string;
  subheadline?: string;
  tiers: PricingTier[];
}

export default function PricingTable({
  headline = 'Flexible Plans for Every Stage',
  subheadline = 'Choose the engagement model that fits your business goals and timeline.',
  tiers = [
    {
      name: 'Starter',
      price: '$1,500',
      period: 'month',
      description: 'Ideal for small teams getting started.',
      features: ['Monthly strategy session', 'Email support', 'Basic KPI dashboard'],
      ctaLabel: 'Get Started',
      ctaHref: '#contact',
      highlighted: false,
    },
    {
      name: 'Growth',
      price: '$3,500',
      period: 'month',
      description: 'Best for scaling businesses.',
      features: ['Weekly advisory calls', 'Advanced analytics', 'Process optimization roadmap', 'Priority support'],
      ctaLabel: 'Choose Growth',
      ctaHref: '#contact',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Tailored for complex organizations.',
      features: ['Dedicated consultant', 'Cross-functional transformation', 'Compliance and governance support'],
      ctaLabel: 'Talk to Sales',
      ctaHref: '#contact',
      highlighted: false,
    },
  ],
}: Partial<PricingTableProps>) {
  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="animate-fade-in-up mt-16 grid gap-8 md:grid-cols-3">
          {tiers.map(function (tier, i) {
            return (
              <Card key={i} className={`card-hover relative flex flex-col border bg-card ${tier.highlighted ? 'border-primary ring-2 ring-primary' : 'border-border'}`}>
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                    {tier.period && <span className="text-muted-foreground">/{tier.period}</span>}
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {tier.features.map(function (feature, j) {
                      return (
                        <li key={j} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 h-4 w-4 text-primary" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full transition-all duration-200 hover:scale-105" variant={tier.highlighted ? 'default' : 'outline'} asChild>
                    <a href={tier.ctaHref}>{tier.ctaLabel}</a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
