import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { TechBackground } from '@/components/TechBackground';
import { ArrowRight } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';
import { stats } from '@/data/stats';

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
        {/* Dark brand overlay keeps the whole hero dark for white text */}
        <div className="absolute inset-0 bg-surface-dark/85" />
        {/* Soft glow behind the headline */}
        <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl" />
        {/* Fade into the page only at the very bottom */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      </div>

      {/* Animated SVG circuit overlay */}
      <TechBackground />

      <div className="mx-auto max-w-6xl px-4 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/20 backdrop-blur-sm px-4 py-1.5 text-sm text-white/90">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Empowering Innovation with World-Class IT Solutions
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-white drop-shadow-lg md:text-6xl lg:text-7xl">
          Build. Deploy.{' '}
          <span className="text-highlight">Scale.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80 drop-shadow md:text-xl">
          AfriNova Tech delivers expert Linux, DevOps, Cloud, and SRE consulting
          to help businesses architect resilient infrastructure and accelerate
          their digital transformation.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" render={<Link to="/contact" />}>
            Book a Consultation <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-white/60 bg-white/10 text-white hover:bg-white/20 hover:text-white" render={<Link to="/services" />}>
            Explore Our Services
          </Button>
        </div>

        {/* Key figures */}
        <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-white/15">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse px-4">
              <dt className="mt-1 text-sm text-white/70">{stat.label}</dt>
              <dd className="text-3xl font-bold text-highlight md:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
