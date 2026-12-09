import { Hero } from '@/components/Hero';
import { ServicesOverview } from '@/components/ServicesOverview';
import { WhyUs } from '@/components/WhyUs';
import { CaseStudyHighlight } from '@/components/CaseStudyHighlight';
import { CTA } from '@/components/CTA';

export function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyUs />
      <CaseStudyHighlight />
      <CTA />
    </>
  );
}
