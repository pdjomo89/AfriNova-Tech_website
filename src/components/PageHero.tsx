import { Badge } from '@/components/ui/badge';

interface PageHeroProps {
  badge: string;
  title: React.ReactNode;
  description: string;
  backgroundImage: string;
}

export function PageHero({ badge, title, description, backgroundImage }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={backgroundImage}
          alt=""
          className="h-full w-full object-cover"
        />
        {/* Dark + green tint overlay */}
        <div className="absolute inset-0 bg-[oklch(0.15_0.04_155)] opacity-75" />
        {/* Gradient fade at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      <div className="mx-auto max-w-6xl px-4 text-center">
        <Badge variant="secondary" className="mb-4 bg-white/15 text-white border-white/20 backdrop-blur-sm">
          {badge}
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-lg md:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80 drop-shadow">
          {description}
        </p>
      </div>
    </section>
  );
}
