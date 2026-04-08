import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="bg-primary py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
          Ready to Transform Your Infrastructure?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80 text-lg">
          Let's discuss how AfriNova Tech can help you build resilient,
          scalable systems that drive your business forward.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-white/90"
            render={<Link to="/contact" />}
          >
            Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            className="bg-green-600 text-white hover:bg-green-700"
            render={<Link to="/services" />}
          >
            Explore Services
          </Button>
        </div>
      </div>
    </section>
  );
}
