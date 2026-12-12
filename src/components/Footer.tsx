import { GraduationCap, Mail, Phone } from 'lucide-react';
import { RouteKey } from '../types';

interface FooterProps {
  onNavigate: (route: RouteKey, anchorId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      id="footer"
      className="bg-light-inverse-surface text-light-inverse-on-surface py-section-sm lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-gutter-sm self-start cursor-pointer"
            >
              <span className="w-9 h-9 rounded-md bg-gradient-to-br from-light-primary-container to-light-secondary text-light-on-primary flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="font-headline text-title-lg text-light-on-primary whitespace-nowrap">
                LearnSphere
              </span>
            </button>
            <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
              Empowering lifelong learners globally with practical, instructor-led courses in technology, design, and business.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-light-on-primary">Quick Links</h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-light-on-primary transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-light-on-primary transition-colors cursor-pointer"
                >
                  Explore Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-light-on-primary transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'contact-main')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-light-on-primary transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-light-on-primary">Support</h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'faq')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-light-on-primary transition-colors cursor-pointer"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('certificates')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-light-on-primary transition-colors cursor-pointer"
                >
                  Verify Certificate
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-light-on-primary transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-light-on-primary">
              Contact Information
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li className="flex items-center gap-gutter-xs">
                <Mail className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
                <a
                  href="mailto:hello@learnsphere.edu"
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-light-on-primary transition-colors"
                >
                  hello@learnsphere.edu
                </a>
              </li>
              <li className="flex items-center gap-gutter-xs">
                <Phone className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
                <a
                  href="tel:+14158904320"
                  className="font-body text-body-sm text-dark-on-surface-variant hover:text-light-on-primary transition-colors tabular-nums"
                >
                  +1 (415) 890-4320
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-dark-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            © 2026 LearnSphere Inc. All rights reserved.
          </p>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            Built for curious minds everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
