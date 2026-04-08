import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { TechBackground } from '@/components/TechBackground';
import { ArrowRight, Server, Cloud, GitBranch } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      {/* Photo background */}
      <div className="absolute inset-0 -z-20">
        <img
          src={heroBg}
          alt=""
          className="h-full w-full object-cover"
        />
        {/* Green tint overlay to match theme */}
        <div className="absolute inset-0 bg-[oklch(0.18_0.04_155)] mix-blend-multiply opacity-80" />
        {/* Gradient fade to page background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </div>

      {/* Animated SVG circuit overlay */}
      <TechBackground />

      <div className="mx-auto max-w-6xl px-4 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/20 backdrop-blur-sm px-4 py-1.5 text-sm text-primary-foreground/90">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Empowering Innovation with World-Class IT Solutions
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-white drop-shadow-lg md:text-6xl lg:text-7xl">
          Build. Deploy.{' '}
          <span className="text-primary">Scale.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80 drop-shadow md:text-xl">
          AfriNova Tech delivers expert Linux, DevOps, Cloud, and SRE consulting
          to help businesses architect resilient infrastructure and accelerate
          their digital transformation.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" render={<Link to="/services" />}>
            Explore Our Services <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-white bg-white/15 text-white hover:bg-white/25 hover:text-white" render={<Link to="/contact" />}>
            Book a Consultation
          </Button>
        </div>

        {/* Floating icons */}
        <div className="mt-16 flex items-center justify-center gap-12 text-white/20">
          <Server className="h-10 w-10 animate-pulse" />
          <Cloud className="h-12 w-12 animate-pulse [animation-delay:0.5s]" />
          <GitBranch className="h-10 w-10 animate-pulse [animation-delay:1s]" />
        </div>
      </div>
    </section>
  );
}
