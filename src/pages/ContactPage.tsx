import { PageHero } from '@/components/PageHero';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import contactBg from '@/assets/contact-bg.jpg';

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    detail: 'info@afrinovatech.net',
    description: 'Send us an email anytime',
  },
  {
    icon: Phone,
    title: 'Phone',
    detail: '(872) 221-0495',
    description: 'Mon-Fri from 8am to 6pm',
  },
  {
    icon: MapPin,
    title: 'Location',
    detail: 'Illinois, USA',
    description: 'Serving clients globally',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    detail: 'Mon - Fri: 8am - 6pm',
    description: 'Weekend support available',
  },
];

export function ContactPage() {
  return (
    <>
      <PageHero
        badge="Contact Us"
        title="Let's Build Something Great"
        description="Ready to modernize your infrastructure? Get in touch and let's discuss how we can help you achieve your goals."
        backgroundImage={contactBg}
      />
      <div className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {contactInfo.map((item) => (
            <Card key={item.title}>
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {item.title === 'Email' ? (
                    <a href={`mailto:${item.detail}`} className="hover:underline">{item.detail}</a>
                  ) : item.title === 'Phone' ? (
                    <a href={`tel:${item.detail.replace(/[^+\d]/g, '')}`} className="hover:underline">{item.detail}</a>
                  ) : (
                    item.detail
                  )}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact form */}
        <div className="mx-auto max-w-2xl">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
              <form
                className="space-y-5"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      placeholder="John"
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      placeholder="Doe"
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="company"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    placeholder="Your company name"
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="service"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select a service</option>
                    <option value="linux">Linux Solutions</option>
                    <option value="devops">DevOps Engineering</option>
                    <option value="cloud">Cloud Architecture</option>
                    <option value="sre">SRE & Observability</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us about your project and how we can help..."
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
        </div>
      </div>
    </>
  );
}
