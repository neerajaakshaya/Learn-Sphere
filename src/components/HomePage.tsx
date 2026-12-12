import { ArrowRight, BookOpen, Star } from 'lucide-react';
import { COURSES, HERO_IMAGE_URL, TESTIMONIALS } from '../data/learnsphereData';
import { Course, RouteKey } from '../types';

interface HomePageProps {
  onNavigate: (route: RouteKey, anchorId?: string) => void;
  onSelectCourse: (course: Course) => void;
  enrolledCourseIds: string[];
}

export function HomePage({
  onNavigate,
  onSelectCourse,
  enrolledCourseIds,
}: HomePageProps) {
  const featuredCourses = COURSES.slice(0, 3);

  return (
    <>
      {/* Hero Split Section */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-sm lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <p className="font-label text-label-md text-light-secondary">
                San Francisco · Global Cohort Learning
              </p>
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface">
                Practical courses built by working practitioners
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Advance your career in software architecture, product design, and applied analytics through structured curricula, verifiable credentials, and direct instructor feedback.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="inline-flex items-center gap-gutter-xs px-gutter-xl py-3.5 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary shadow-md hover:opacity-95 hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap cursor-pointer"
              >
                <span className="font-label text-label-lg">Explore Courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-full bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="font-label text-label-lg">Contact Admissions</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] lg:min-h-[380px] rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <img
                src={HERO_IMAGE_URL}
                alt="Learners collaborating inside the LearnSphere studio workspace"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Outcomes Strip */}
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl mt-gutter-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                42,000+
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Active learners across 60 countries
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                180+
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Instructor-led studio courses
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                94%
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Verified cohort completion rate
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                4.9 / 5.0
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Average student course evaluation
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="bg-light-surface py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Featured Programs
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Rigorous, project-based tracks designed for measurable professional growth.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="self-start sm:self-auto inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>View all courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {featuredCourses.map((course) => {
              const isEnrolled = enrolledCourseIds.includes(course.id);
              return (
                <article
                  key={course.id}
                  className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <div>
                    <div className="aspect-[4/3] bg-light-surface-container-low overflow-hidden border-b border-light-outline-variant">
                      {course.imageUrl ? (
                        <img
                          src={course.imageUrl}
                          alt={course.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-primary-soft text-light-primary">
                          <BookOpen className="w-10 h-10" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                    <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                      <div className="flex items-center gap-2 text-body-sm text-light-on-surface-variant">
                        <span>{course.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{course.level}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{course.durationWeeks} weeks</span>
                      </div>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        {course.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {course.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-1.5 text-body-sm text-light-on-surface-variant tabular-nums">
                      <Star className="w-4 h-4 text-rating-gold fill-rating-gold" aria-hidden="true" />
                      <span className="font-label text-label-md text-light-on-surface">
                        {course.rating.toFixed(1)}
                      </span>
                      <span>· {course.price}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className="px-4 py-2 rounded-full bg-primary-soft text-light-primary hover:bg-primary-tint transition-colors font-label text-label-md whitespace-nowrap cursor-pointer"
                    >
                      {isEnrolled ? 'View Syllabus (Enrolled)' : 'Preview Course'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-light-surface-container-low border-t border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Learner Outcomes
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Measurable engineering, design, and leadership results reported by LearnSphere graduates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <p className="font-body text-body-md text-light-on-surface">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="pt-gutter-sm border-t border-light-outline-variant">
                  <p className="font-label text-label-md text-light-on-surface">{item.name}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.role} · {item.organization}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
