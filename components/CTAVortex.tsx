'use client';
import { Vortex } from '@/components/ui/backgrounds/vortex';
import { Button } from '@/components/ui/button';

interface CTAVortexProps {
  headline: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export default function CTAVortex({
  headline = 'Ready to Move Your Business Forward?',
  description = 'Schedule a consultation to discuss your priorities and build a results-driven action plan.',
  ctaLabel = 'Schedule Consultation',
  ctaHref = '#contact',
  secondaryCtaLabel = 'Explore Services',
  secondaryCtaHref = '#services',
}: Partial<CTAVortexProps>) {
  return (
    <section className="mx-auto h-[30rem] w-full overflow-hidden rounded-md bg-background">
      <Vortex backgroundColor="transparent" baseHue={20} className="flex h-full w-full flex-col items-center justify-center px-2 py-4 md:px-10">
        <div className="animate-fade-in-up">
          <h2 className="text-center text-2xl font-bold text-foreground md:text-6xl">{headline}</h2>
          {description && <p className="mx-auto mt-6 max-w-xl text-center text-sm text-muted-foreground md:text-xl">{description}</p>}
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
            <Button size="lg" className="bg-primary px-8 py-6 text-lg text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary/90" asChild>
              <a href={ctaHref}>{ctaLabel}</a>
            </Button>
            {secondaryCtaLabel && secondaryCtaHref && (
              <Button variant="outline" size="lg" className="border-primary px-8 py-6 text-lg text-foreground transition-all duration-200 hover:scale-105" asChild>
                <a href={secondaryCtaHref}>{secondaryCtaLabel}</a>
              </Button>
            )}
          </div>
        </div>
      </Vortex>
    </section>
  );
}
