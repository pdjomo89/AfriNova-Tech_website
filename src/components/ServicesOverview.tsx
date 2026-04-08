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

const services = [
  {
    icon: Terminal,
    title: 'Linux Solutions',
    description:
      'Enterprise Linux administration, hardening, and automation tailored to your workloads.',
    tags: ['RHEL', 'Ubuntu', 'Security Hardening'],
  },
  {
    icon: Container,
    title: 'DevOps Engineering',
    description:
      'End-to-end CI/CD pipelines, Infrastructure as Code, and containerization strategies.',
    tags: ['Docker', 'Kubernetes', 'Terraform'],
  },
  {
    icon: Cloud,
    title: 'Cloud Architecture',
    description:
      'Multi-cloud strategy and migration across AWS, GCP, and Azure.',
    tags: ['AWS', 'GCP', 'Azure'],
  },
  {
    icon: Activity,
    title: 'SRE & Observability',
    description:
      'Build, maintain, and monitor production pipelines with SRE best practices.',
    tags: ['Monitoring', 'SLOs', 'Incident Response'],
  },
];

export function ServicesOverview() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            Our Services
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Solutions That Drive Results
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From infrastructure to observability, we provide comprehensive IT
            consulting services to modernize your technology stack.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group transition-all hover:shadow-lg hover:border-primary/30"
            >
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
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button size="lg" variant="outline" render={<Link to="/services" />}>
            View All Services <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
