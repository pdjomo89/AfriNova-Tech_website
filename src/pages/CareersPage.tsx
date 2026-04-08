import { PageHero } from '@/components/PageHero';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  MapPin,
  Clock,
  Code,
  Cloud,
  Activity,
  Terminal,
  ArrowRight,
} from 'lucide-react';
import careersBg from '@/assets/careers-bg.jpg';

const openings = [
  {
    icon: Terminal,
    title: 'Senior Linux Engineer',
    type: 'Full-time',
    location: 'Remote (US)',
    description:
      'Design and manage enterprise Linux environments. Strong experience with RHEL, Ubuntu, automation, and security hardening required.',
  },
  {
    icon: Code,
    title: 'DevOps Engineer',
    type: 'Full-time',
    location: 'Remote (US)',
    description:
      'Build and maintain CI/CD pipelines using Docker, Kubernetes, Terraform, and GitOps workflows for diverse client projects.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions Architect',
    type: 'Full-time',
    location: 'Remote (US)',
    description:
      'Lead cloud architecture engagements across AWS, GCP, and Azure. Multi-cloud certification and migration experience preferred.',
  },
  {
    icon: Activity,
    title: 'Site Reliability Engineer',
    type: 'Full-time',
    location: 'Remote (US)',
    description:
      'Implement observability stacks, define SLOs, and build incident response frameworks for production systems.',
  },
];

const perks = [
  'Fully remote — work from anywhere',
  'Competitive salary and equity',
  'Learning & certification budget',
  'Flexible working hours',
  'Home office setup allowance',
  'Annual team retreats',
];

export function CareersPage() {
  return (
    <>
      <PageHero
        badge="Careers"
        title={<>Join the <span className="text-primary">AfriNova</span> Team</>}
        description="We're building a world-class team of engineers passionate about open-source, cloud infrastructure, and innovation. Come grow with us."
        backgroundImage={careersBg}
      />
      <div className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
        <div className="mb-20 rounded-xl border bg-secondary/30 p-8 md:p-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Why Work With Us</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((perk) => (
              <div key={perk} className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <ArrowRight className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">{perk}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Open positions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-2">Open Positions</h2>
          <p className="text-muted-foreground">
            Find your next role and help shape the future of IT.
          </p>
        </div>

        <div className="space-y-6 mb-16">
          {openings.map((job) => (
            <Card key={job.title} className="group transition-all hover:shadow-lg hover:border-primary/30">
              <CardHeader>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <job.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{job.title}</CardTitle>
                      <CardDescription className="mt-1 text-base">
                        {job.description}
                      </CardDescription>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="shrink-0 self-start"
                    render={<Link to="/contact" />}
                  >
                    Apply Now
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4" />
                    {job.type}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    Flexible hours
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center rounded-xl border bg-primary/5 p-8 md:p-12">
          <h2 className="text-2xl font-bold mb-3">Don't see the right role?</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            We're always looking for talented engineers. Send us your resume
            and tell us how you'd like to contribute.
          </p>
          <Button size="lg" render={<Link to="/contact" />}>
            Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        </div>
      </div>
    </>
  );
}
