import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export function CTA() {
  return (
    <section className="bg-primary py-20 dark:bg-primary/20 md:py-28">
      <Reveal className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Ready to Transform Your Infrastructure?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
          Let's discuss how AfriNova Tech can help you build resilient,
          scalable systems that drive your business forward.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            render={<Link to="/contact" />}
          >
            Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white"
            render={<Link to="/services" />}
          >
            Explore Services
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
