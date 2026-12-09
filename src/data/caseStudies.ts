import { Terminal, GitBranch, Cloud } from 'lucide-react';

export const caseStudies = [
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
