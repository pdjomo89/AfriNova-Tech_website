import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Zap, Shield, Users, TrendingUp } from 'lucide-react';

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
    <section className="bg-secondary/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            Why Choose Us
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Partners in Your Success
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We don't just deliver projects — we build lasting partnerships that
            drive continuous improvement.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <Card key={reason.title} className="text-center">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <reason.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {reason.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
