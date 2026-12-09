import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { caseStudies } from '@/data/caseStudies';
import { Reveal } from '@/components/Reveal';

export function CaseStudyHighlight() {
  const [featured, ...others] = [caseStudies[1], caseStudies[0], caseStudies[2]];

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge className="mb-4 bg-highlight/25 text-highlight-foreground dark:text-highlight">
              Proven Results
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Real Impact for Real Teams
            </h2>
          </div>
          <Button variant="outline" render={<Link to="/case-studies" />}>
            All Case Studies <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Featured case study */}
        <Reveal>
        <article className="mt-12 grid overflow-hidden rounded-2xl ring-1 ring-foreground/10 lg:grid-cols-5">
          <div className="bg-card p-8 lg:col-span-3 md:p-10">
            <div className="mb-4 flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <featured.icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                {featured.category} · {featured.client}
              </span>
            </div>
            <h3 className="text-2xl font-bold tracking-tight">{featured.title}</h3>
            <p className="mt-4 text-muted-foreground">{featured.summary}</p>
            <Link
              to="/case-studies"
              className="mt-6 inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              Read the full story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-px bg-primary/15 lg:col-span-2">
            {featured.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse justify-center bg-primary/5 p-6">
                <dt className="mt-1 text-sm text-muted-foreground">{r.label}</dt>
                <dd className="text-3xl font-bold text-primary">{r.metric}</dd>
              </div>
            ))}
          </dl>
        </article>
        </Reveal>

        {/* Other case studies */}
        <Reveal delay={150} className="mt-6 grid gap-6 md:grid-cols-2">
          {others.map((study) => (
            <Link
              key={study.title}
              to="/case-studies"
              className="group flex items-start gap-4 rounded-xl p-6 ring-1 ring-foreground/10 transition-all hover:bg-card hover:shadow-md hover:ring-primary/30"
            >
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <study.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{study.category}</p>
                <h3 className="mt-1 font-semibold leading-snug group-hover:text-primary">
                  {study.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-foreground">
                  {study.results[0].metric} {study.results[0].label.toLowerCase()}
                </p>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
