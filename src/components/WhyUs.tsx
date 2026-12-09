import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Users, TrendingUp } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const reasons = [
  {
    icon: Zap,
    title: 'Rapid Delivery',
    description:
      'We move fast without breaking things. Our agile methodology and automation-first mindset ensure quick time-to-value.',
  },
  {
    icon: Shield,
    title: 'Security First',
    description:
      'Every solution we deliver is built with security baked in — from hardened Linux configurations to zero-trust cloud architectures.',
  },
  {
    icon: Users,
    title: 'Dedicated Partnership',
    description:
      'We embed with your team, transfer knowledge, and build internal capabilities so you grow stronger with every engagement.',
  },
  {
    icon: TrendingUp,
    title: 'Cost Optimization',
    description:
      'We help you get the most from your cloud spend through right-sizing, reserved capacity planning, and architectural efficiency.',
  },
];

export function WhyUs() {
  return (
    <section className="bg-surface-dark py-20 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Badge className="mb-4 bg-highlight/15 text-highlight">
              Why Choose Us
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Partners in Your Success
            </h2>
          </div>
          <p className="text-white/70 md:text-lg">
            We don't just deliver projects — we build lasting partnerships that
            drive continuous improvement.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <li key={reason.title}>
            <Reveal delay={i * 100} className="h-full border-t border-white/15 pt-6">
              <div className="mb-5 flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/20 text-primary">
                  <reason.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-sm text-white/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold">{reason.title}</h3>
              <p className="text-sm leading-relaxed text-white/65">
                {reason.description}
              </p>
            </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
