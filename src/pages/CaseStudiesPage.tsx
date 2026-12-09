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
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Clock,
  Users,
} from 'lucide-react';
import caseStudiesBg from '@/assets/casestudies-bg.jpg';
import { caseStudies } from '@/data/caseStudies';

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
