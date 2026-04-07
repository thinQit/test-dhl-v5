'use client';
import { Spotlight } from '@/components/ui/backgrounds/spotlight';
import { TypewriterEffect } from '@/components/ui/text/typewriter-effect';
import { Button } from '@/components/ui/button';

interface HeroSpotlightProps {
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  imageSrc?: string;
}

export default function HeroSpotlight({
  headline = 'Trusted Business Advisory for Modern Teams',
  subheadline = 'We help organizations simplify complexity, improve performance, and deliver measurable outcomes.',
  primaryCta = { label: 'Book a Consultation', href: '#contact' },
  secondaryCta = { label: 'View Services', href: '#services' },
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577722/site-images/hero-backgrounds/13371856.jpg',
}: Partial<HeroSpotlightProps>) {
  var words = headline.split(' ').map(function (word) {
    return { text: word, className: 'text-foreground' };
  });

  return (
    <section className="relative flex min-h-[600px] flex-col items-center justify-center overflow-hidden rounded-md bg-background antialiased md:min-h-[700px]">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#FFCC00" />
      {imageSrc && (
        <div className="absolute inset-0 z-0">
          <img src={imageSrc} alt="" className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-background/80" />
        </div>
      )}
      <div className="animate-fade-in-up relative z-10 mx-auto w-full max-w-4xl p-4 pt-20 text-center md:pt-0">
        <TypewriterEffect words={words} className="text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl" cursorClassName="bg-primary" />
        <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">{subheadline}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="bg-primary px-8 py-6 text-lg text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary/90" asChild>
            <a href={primaryCta.href}>{primaryCta.label}</a>
          </Button>
          {secondaryCta && (
            <Button variant="outline" size="lg" className="border-primary px-8 py-6 text-lg text-foreground transition-all duration-200 hover:scale-105" asChild>
              <a href={secondaryCta.href}>{secondaryCta.label}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
