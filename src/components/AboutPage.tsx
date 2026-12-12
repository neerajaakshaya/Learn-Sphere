import { ArrowRight, Award, Globe, Users } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/learnsphereData';
import { RouteKey } from '../types';

interface AboutPageProps {
  onNavigate: (route: RouteKey) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-sm lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xs max-w-3xl">
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface">
            About LearnSphere
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Founded in San Francisco, LearnSphere partners with senior engineers, designers, and researchers to make rigorous technical education accessible worldwide.
          </p>
        </div>
      </section>

      <section className="bg-light-surface py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-light-outline-variant aspect-[16/10] bg-light-surface-container">
              <img
                src={HERO_IMAGE_URL}
                alt="LearnSphere San Francisco collaborative learning space"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Built around real production standards
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Every LearnSphere program is authored and maintained by active practitioners. Instead of passive slide decks, students build versioned repositories, complete peer-reviewed design specs, and earn cryptographically verifiable certificates.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Whether you are upskilling individually or onboarding a 200-person engineering organization, our curriculum team keeps every module aligned with modern industry tooling.
              </p>
              <div className="pt-gutter-sm flex flex-wrap gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="inline-flex items-center gap-gutter-xs px-gutter-xl py-3 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary shadow-sm hover:opacity-95 font-label text-label-lg cursor-pointer"
                >
                  <span>Browse Curriculum</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center px-gutter-xl py-3 rounded-full bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft font-label text-label-lg cursor-pointer"
                >
                  <span>Speak With Us</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-light-outline-variant">
            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="w-10 h-10 rounded-md bg-primary-soft text-light-primary flex items-center justify-center">
                <Users className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Practitioner Faculty
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                100% of courses are led by principal engineers, staff designers, and analytics directors with live office hours.
              </p>
            </div>

            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="w-10 h-10 rounded-md bg-secondary-soft text-light-secondary flex items-center justify-center">
                <Award className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Verifiable Credentials
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Every graduate receives a permanent, employer-verifiable certificate ID linked directly to completed capstone work.
              </p>
            </div>

            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="w-10 h-10 rounded-md bg-primary-soft text-light-primary flex items-center justify-center">
                <Globe className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Lifetime Updates
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Technology evolves quickly. Enrolled students retain access to all curriculum revisions, templates, and codebases.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
