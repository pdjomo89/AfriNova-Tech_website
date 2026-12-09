import { Link } from 'react-router-dom';
import { Separator } from '@/components/ui/separator';
import { Mail } from 'lucide-react';
// Inline SVG icons since lucide-react no longer includes brand icons
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
import logoDark from '@/assets/logo-dark.svg';

export function Footer() {
  return (
    <footer className="border-t bg-surface-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <img src={logoDark} alt="AfriNova Tech" className="h-14 w-auto" />
            </Link>
            <p className="mt-3 text-sm text-white/60">
              Engineering excellence from Illinois. Your trusted
              partner for Linux, DevOps, Cloud, and SRE solutions.
            </p>
            <a
              href="mailto:info@afrinovatech.net"
              className="mt-3 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-highlight"
            >
              <Mail className="h-4 w-4" />
              info@afrinovatech.net
            </a>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://facebook.com/afrinovatech"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-highlight hover:text-highlight-foreground"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/company/afrinovatech"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-highlight hover:text-highlight-foreground"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-white">Services</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <Link to="/services" className="hover:text-highlight transition-colors">
                  Linux Solutions
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-highlight transition-colors">
                  DevOps Engineering
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-highlight transition-colors">
                  Cloud Architecture
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-highlight transition-colors">
                  SRE & Observability
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-white">Company</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <Link to="/about" className="hover:text-highlight transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-highlight transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-highlight transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/15" />

        <p className="text-center text-sm text-white/50">
          &copy; {new Date().getFullYear()} AfriNova Tech. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
