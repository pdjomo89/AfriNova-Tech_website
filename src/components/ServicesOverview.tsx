import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import {
  Terminal,
  Container,
  Cloud,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const services = [
  {
    icon: Terminal,
    id: 'linux',
    title: 'Linux Solutions',
    description:
      'Enterprise Linux administration, hardening, and automation tailored to your workloads.',
    tags: ['RHEL', 'Ubuntu', 'Security Hardening'],
  },
  {
    icon: Container,
    id: 'devops',
    title: 'DevOps Engineering',
    description:
      'End-to-end CI/CD pipelines, Infrastructure as Code, and containerization strategies.',
    tags: ['Docker', 'Kubernetes', 'Terraform'],
  },
  {
    icon: Cloud,
    id: 'cloud',
    title: 'Cloud Architecture',
    description:
      'Multi-cloud strategy and migration across AWS, GCP, and Azure.',
    tags: ['AWS', 'GCP', 'Azure'],
  },
  {
    icon: Activity,
    id: 'sre',
    title: 'SRE & Observability',
    description:
      'Build, maintain, and monitor production pipelines with SRE best practices.',
    tags: ['Monitoring', 'SLOs', 'Incident Response'],
  },
];

export function ServicesOverview() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-5">
        <div className="lg:col-span-2 lg:sticky lg:top-28 lg:self-start">
          <Badge className="mb-4 bg-highlight/25 text-highlight-foreground dark:text-highlight">
            Our Services
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Solutions That Drive Results
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            From infrastructure to observability, we provide comprehensive IT
            consulting services to modernize your technology stack.
          </p>
          <Button size="lg" variant="outline" className="mt-8" render={<Link to="/services" />}>
            View All Services <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 100} className="h-full">
            <Link to={`/services#${service.id}`} className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <Card className="h-full transition-all group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:ring-primary/40">
              <CardHeader>
                <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardContent className="mt-auto">
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </CardContent>
            </Card>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
