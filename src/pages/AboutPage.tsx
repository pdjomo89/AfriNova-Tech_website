import { PageHero } from '@/components/PageHero';
import { Card, CardContent } from '@/components/ui/card';
import {
  CheckCircle,
  Target,
  Eye,
  Heart,
  Users,
  Globe,
} from 'lucide-react';
import aboutBg from '@/assets/about-bg.jpg';

const highlights = [
  'Deep expertise in open-source and Linux ecosystems',
  'Multi-cloud certified consultants (AWS, GCP, Azure)',
  'Production-grade CI/CD pipeline design and maintenance',
  'SRE-driven approach with SLIs, SLOs, and error budgets',
  'Proven track record across startups and enterprises',
  'Illinois-based, globally connected perspective',
];

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description:
      'We hold ourselves to the highest engineering standards in everything we deliver.',
  },
  {
    icon: Heart,
    title: 'Integrity',
    description:
      'We build trust through transparency, honest communication, and delivering on our promises.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description:
      'We work alongside your team, transferring knowledge and building internal capabilities.',
  },
  {
    icon: Globe,
    title: 'Impact',
    description:
      'We are driven by the belief that technology can transform businesses and communities everywhere.',
  },
];

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '99.9%', label: 'Uptime Achieved' },
  { value: '5+', label: 'Years Experience' },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Us"
        title={<>Engineering Excellence, <span className="text-primary">Innovative Solutions</span></>}
        description="We combine deep technical expertise with an intimate understanding of the challenges and opportunities in emerging markets."
        backgroundImage={aboutBg}
      />
      <div className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 md:grid-cols-2 mb-20">
          <Card className="border-primary/20">
            <CardContent className="p-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To empower organizations across the US and beyond with
                world-class IT infrastructure solutions. We bridge the gap
                between cutting-edge technology and practical business outcomes,
                enabling our clients to build, deploy, and scale with confidence.
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardContent className="p-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold mb-3">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading IT consulting partner for businesses seeking
                reliable, scalable, and innovative infrastructure solutions —
                proving that world-class technology expertise is not bound by
                geography.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 mb-20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold text-primary">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Who we are */}
        <div className="grid gap-12 md:grid-cols-2 md:items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-6">
              Who We Are
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              AfriNova Tech is an IT consulting firm built on the belief that
              world-class technology solutions can emerge from Illinois.
              We combine deep technical expertise in Linux, DevOps, Cloud, and
              Site Reliability Engineering with an intimate understanding of the
              challenges and opportunities in emerging markets.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our team of seasoned engineers partners with organizations to
              design, build, and maintain infrastructure that is resilient,
              scalable, and cost-effective — enabling our clients to focus on
              what they do best.
            </p>
          </div>

          <div className="space-y-4">
            {highlights.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">
            Our Values
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            The principles that guide everything we do.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <Card key={value.title} className="text-center">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{value.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        </div>
      </div>
    </>
  );
}
