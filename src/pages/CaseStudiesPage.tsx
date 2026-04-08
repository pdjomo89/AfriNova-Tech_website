import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Terminal,
  GitBranch,
  Cloud,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Clock,
  Users,
} from 'lucide-react';
import caseStudiesBg from '@/assets/casestudies-bg.jpg';

const caseStudies = [
  {
    icon: Terminal,
    category: 'Linux',
    title: 'Enterprise Linux Migration for a Major US Bank',
    client: 'Leading US Financial Institution',
    duration: '6 months',
    team: '4 engineers',
    summary:
      'Migrated 200+ legacy Windows and Solaris servers to hardened RHEL 9 across three data centers, reducing licensing costs by 60% and improving system uptime to 99.99%.',
    challenge:
      'The client was running a mix of aging Solaris and Windows Server environments with inconsistent patching, no centralized configuration management, and frequent unplanned downtime impacting core banking operations.',
    solution: [
      'Conducted full infrastructure audit and created a phased migration roadmap',
      'Deployed RHEL 9 with CIS benchmark hardening across all production servers',
      'Implemented Ansible automation for provisioning, patching, and compliance checks',
      'Set up centralized log aggregation with rsyslog and Elasticsearch',
      'Designed high-availability clusters with Pacemaker and Corosync for critical workloads',
      'Trained the internal IT team on Linux administration and troubleshooting',
    ],
    results: [
      { metric: '99.99%', label: 'Uptime achieved' },
      { metric: '60%', label: 'Licensing cost reduction' },
      { metric: '200+', label: 'Servers migrated' },
      { metric: '85%', label: 'Faster patching cycles' },
    ],
    tags: ['RHEL 9', 'Ansible', 'CIS Hardening', 'Pacemaker', 'High Availability'],
  },
  {
    icon: GitBranch,
    category: 'DevOps',
    title: 'CI/CD Pipeline Overhaul for a Fintech Startup',
    client: 'Fast-growing US Fintech Company',
    duration: '3 months',
    team: '3 engineers',
    summary:
      'Redesigned the entire CI/CD pipeline from manual deployments to a fully automated GitOps workflow, reducing deployment time from 4 hours to 12 minutes with zero-downtime releases.',
    challenge:
      'The engineering team was deploying manually via SSH to production servers. Releases took 4+ hours, required a change freeze window, and frequently caused incidents due to configuration drift between environments.',
    solution: [
      'Containerized all microservices with Docker and created optimized multi-stage builds',
      'Orchestrated workloads on Kubernetes (EKS) with Helm charts for each service',
      'Built multi-stage CI pipelines in GitHub Actions with automated testing, security scanning, and image building',
      'Implemented ArgoCD for GitOps-based continuous delivery with automatic rollbacks',
      'Created Terraform modules for infrastructure provisioning across staging and production',
      'Set up secrets management with HashiCorp Vault integrated into the deployment pipeline',
    ],
    results: [
      { metric: '12 min', label: 'Deploy time (from 4hrs)' },
      { metric: '0', label: 'Downtime during deploys' },
      { metric: '15x', label: 'More frequent releases' },
      { metric: '95%', label: 'Test coverage achieved' },
    ],
    tags: ['GitHub Actions', 'Docker', 'Kubernetes', 'ArgoCD', 'Terraform', 'Vault'],
  },
  {
    icon: Cloud,
    category: 'AWS',
    title: 'AWS Cloud Migration & Cost Optimization for an E-Commerce Platform',
    client: 'Regional E-Commerce Marketplace',
    duration: '5 months',
    team: '5 engineers',
    summary:
      'Migrated an on-premise monolithic application to a cloud-native architecture on AWS, achieving 40% cost savings and the ability to auto-scale during peak shopping events handling 10x normal traffic.',
    challenge:
      'The client\'s on-premise infrastructure couldn\'t handle traffic spikes during seasonal sales events, leading to site crashes and lost revenue. The monolithic PHP application was tightly coupled to a single MySQL database with no caching layer.',
    solution: [
      'Decomposed the monolith into microservices running on AWS ECS Fargate',
      'Migrated the database to Amazon Aurora MySQL with read replicas for scaling',
      'Implemented Amazon ElastiCache (Redis) for session management and product catalog caching',
      'Set up CloudFront CDN for static assets and API caching at the edge',
      'Designed auto-scaling policies based on CPU, memory, and custom request-rate metrics',
      'Implemented AWS Cost Explorer dashboards and Reserved Instance planning, saving 40% on compute',
      'Built a disaster recovery plan with cross-region replication and automated failover',
    ],
    results: [
      { metric: '40%', label: 'Cloud cost savings' },
      { metric: '10x', label: 'Traffic handled at peak' },
      { metric: '99.95%', label: 'Availability SLA met' },
      { metric: '<200ms', label: 'P95 response time' },
    ],
    tags: ['AWS ECS', 'Aurora', 'ElastiCache', 'CloudFront', 'Auto Scaling', 'Cost Optimization'],
  },
];

export function CaseStudiesPage() {
  return (
    <>
      <PageHero
        badge="Case Studies"
        title="Real Projects, Real Results"
        description="See how we've helped organizations transform their infrastructure with Linux, DevOps, and cloud solutions."
        backgroundImage={caseStudiesBg}
      />

      <div className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="space-y-16">
            {caseStudies.map((study) => (
              <Card key={study.title} className="overflow-hidden">
                {/* Header */}
                <CardHeader className="bg-secondary/30 pb-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <study.icon className="h-7 w-7" />
                      </div>
                      <div>
                        <Badge className="mb-2">{study.category}</Badge>
                        <CardTitle className="text-2xl leading-tight">
                          {study.title}
                        </CardTitle>
                        <CardDescription className="mt-2 text-base">
                          {study.summary}
                        </CardDescription>
                      </div>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="mt-4 flex flex-wrap gap-6 text-sm text-muted-foreground ml-[4.5rem]">
                    <span className="flex items-center gap-1.5">
                      <Users className="h-4 w-4" />
                      {study.client}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {study.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="h-4 w-4" />
                      {study.team}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="p-0">
                  <div className="grid md:grid-cols-2">
                    {/* Challenge & Solution */}
                    <div className="p-6 md:p-8">
                      <h3 className="text-lg font-semibold mb-3">The Challenge</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                        {study.challenge}
                      </p>

                      <h3 className="text-lg font-semibold mb-3">Our Solution</h3>
                      <ul className="space-y-2.5">
                        {study.solution.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span className="text-sm text-muted-foreground">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Results & Tags */}
                    <div className="border-t md:border-t-0 md:border-l bg-secondary/20 p-6 md:p-8">
                      <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        Results
                      </h3>
                      <div className="grid grid-cols-2 gap-6 mb-8">
                        {study.results.map((result) => (
                          <div key={result.label}>
                            <p className="text-3xl font-bold text-primary">
                              {result.metric}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {result.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <Separator className="mb-6" />

                      <h4 className="text-sm font-semibold mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {study.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20 text-center rounded-xl border bg-primary/5 p-8 md:p-12">
            <h2 className="text-2xl font-bold mb-3">
              Ready to Be Our Next Success Story?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Let's discuss how we can deliver similar results for your
              organization. Every engagement starts with a free consultation.
            </p>
            <Button size="lg" render={<Link to="/contact" />}>
              Start a Conversation <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
