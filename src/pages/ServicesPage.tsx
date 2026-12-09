import { PageHero } from '@/components/PageHero';
import { Badge } from '@/components/ui/badge';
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
  CheckCircle,
} from 'lucide-react';
import servicesBg from '@/assets/services-bg.jpg';

const services = [
  {
    icon: Terminal,
    id: 'linux',
    title: 'Linux Solutions',
    description:
      'Enterprise Linux administration, hardening, and automation. We design and manage robust Linux environments tailored to your workloads.',
    tags: ['RHEL', 'Ubuntu', 'SUSE', 'Kernel Tuning', 'Security Hardening'],
    details: [
      'System architecture design and deployment',
      'Performance tuning and kernel optimization',
      'Security hardening and compliance auditing',
      'Automated provisioning with Ansible and Puppet',
      'Migration from legacy systems to modern Linux',
      '24/7 support and incident management',
    ],
  },
  {
    icon: Container,
    id: 'devops',
    title: 'DevOps Engineering',
    description:
      'End-to-end CI/CD pipelines, Infrastructure as Code, and containerization strategies that accelerate your delivery velocity.',
    tags: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'GitOps'],
    details: [
      'CI/CD pipeline design with Jenkins, GitLab CI, GitHub Actions',
      'Container orchestration with Kubernetes and Docker Swarm',
      'Infrastructure as Code with Terraform and Pulumi',
      'GitOps workflows with ArgoCD and Flux',
      'Secrets management and policy enforcement',
      'Developer experience and platform engineering',
    ],
  },
  {
    icon: Cloud,
    id: 'cloud',
    title: 'Cloud Architecture',
    description:
      'Multi-cloud strategy and migration across AWS, GCP, and Azure. We architect scalable, cost-optimized cloud infrastructure.',
    tags: ['AWS', 'GCP', 'Azure', 'Multi-Cloud', 'Cost Optimization'],
    details: [
      'Cloud readiness assessment and migration planning',
      'Multi-cloud and hybrid cloud architecture',
      'Serverless and microservices design patterns',
      'Cost optimization and FinOps implementation',
      'Cloud security and identity management',
      'Disaster recovery and business continuity',
    ],
  },
  {
    icon: Activity,
    id: 'sre',
    title: 'SRE & Observability',
    description:
      'Build, maintain, and monitor production pipelines with SRE best practices. We implement SLIs, SLOs, and incident response frameworks.',
    tags: ['Monitoring', 'Alerting', 'SLOs', 'Incident Response', 'Pipelines'],
    details: [
      'SLI/SLO definition and error budget management',
      'Observability stack setup (Prometheus, Grafana, ELK)',
      'Distributed tracing with Jaeger and OpenTelemetry',
      'Incident response runbooks and automation',
      'Chaos engineering and reliability testing',
      'On-call process design and escalation policies',
    ],
  },
];

export function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Our Services"
        title="Solutions That Drive Results"
        description="From infrastructure to observability, we provide comprehensive IT consulting services to modernize your technology stack."
        backgroundImage={servicesBg}
      />
      <div className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
        <div className="space-y-12">
          {services.map((service, index) => (
            <Card
              key={service.title}
              id={service.id}
              className="scroll-mt-24 overflow-hidden"
            >
              <div className={`grid md:grid-cols-2 ${index % 2 === 1 ? 'md:[direction:rtl]' : ''}`}>
                {/* Info side */}
                <div className="md:[direction:ltr]">
                  <CardHeader>
                    <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <service.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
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
                </div>

                {/* Details side */}
                <div className="border-t md:border-t-0 md:border-l bg-secondary/30 p-6 md:[direction:ltr]">
                  <h3 className="font-semibold mb-4">What we deliver</h3>
                  <ul className="space-y-3">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
        </div>
      </div>
    </>
  );
}
