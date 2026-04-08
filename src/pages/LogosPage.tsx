import { Card, CardContent } from '@/components/ui/card';

const logos = [
  {
    name: 'Option 1 — Terminal Circuit',
    description: 'Code brackets with circuit traces and network nodes',
    file: '/logos/logo-africa-circuit.svg',
  },
  {
    name: 'Option 2 — Cloud Infrastructure',
    description: 'Cloud with server rack and pipeline endpoints',
    file: '/logos/logo-shield-africa.svg',
  },
  {
    name: 'Option 3 — CI/CD Pipeline',
    description: 'DevOps pipeline: Code > Build > Test > Deploy',
    file: '/logos/logo-baobab-tech.svg',
  },
  {
    name: 'Option 4 — Favicon / Icon',
    description: 'Terminal with deploy command and network nodes',
    file: '/logos/logo-icon-mark.svg',
    small: true,
  },
  {
    name: 'Option 5 — Network Hexagon',
    description: 'Hexagonal mesh with central hub and service nodes',
    file: '/logos/logo-dark.svg',
    dark: true,
  },
  {
    name: 'Option 6 — Kubernetes Wheel',
    description: 'Helm-style wheel with pod nodes on each spoke',
    file: '/logos/logo-6-kubernetes.svg',
  },
  {
    name: 'Option 7 — Infrastructure Layers',
    description: 'Stacked isometric layers: IaaS / PaaS / SaaS',
    file: '/logos/logo-7-layers.svg',
  },
  {
    name: 'Option 8 — SRE Monitor',
    description: 'Uptime monitoring dashboard with 99.99% SLO graph',
    file: '/logos/logo-8-monitor.svg',
  },
  {
    name: 'Option 9 — Linux Terminal',
    description: 'Terminal window with git + terraform commands and branch graph',
    file: '/logos/logo-9-linux.svg',
  },
  {
    name: 'Option 10 — Global Network',
    description: 'Globe with data center nodes and mesh connections',
    file: '/logos/logo-10-globe.svg',
  },
];

export function LogosPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-3xl font-bold text-center mb-4">Logo Options</h1>
        <p className="text-center text-muted-foreground mb-12">
          10 tech-focused logo concepts. Click to download.
        </p>

        <div className="space-y-8">
          {logos.map((logo) => (
            <Card key={logo.name}>
              <CardContent className={`p-8 ${'dark' in logo && logo.dark ? 'bg-[#1a1a2e] rounded-lg' : ''}`}>
                <h2 className={`text-lg font-semibold mb-1 ${'dark' in logo && logo.dark ? 'text-white' : ''}`}>
                  {logo.name}
                </h2>
                <p className={`text-sm mb-6 ${'dark' in logo && logo.dark ? 'text-gray-400' : 'text-muted-foreground'}`}>
                  {logo.description}
                </p>
                <a href={logo.file} download className="block">
                  <img
                    src={logo.file}
                    alt={logo.name}
                    className={'small' in logo && logo.small ? 'w-24 h-24' : 'w-full max-w-lg'}
                  />
                </a>
                <a
                  href={logo.file}
                  download
                  className="inline-block mt-4 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition"
                >
                  Download SVG
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
