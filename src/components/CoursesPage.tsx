import { useMemo, useState } from 'react';
import { BookOpen, Search, Star } from 'lucide-react';
import { COURSES } from '../data/learnsphereData';
import { Course, CourseCategory, CourseLevel } from '../types';

interface CoursesPageProps {
  onSelectCourse: (course: Course) => void;
  enrolledCourseIds: string[];
  focusCategories?: boolean;
}

const CATEGORIES: ('All' | CourseCategory)[] = [
  'All',
  'Software Engineering',
  'Product Design',
  'Data & Strategy',
  'Cloud Systems',
];

const LEVELS: ('All' | CourseLevel)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export function CoursesPage({
  onSelectCourse,
  enrolledCourseIds,
}: CoursesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CourseCategory>('All');
  const [selectedLevel, setSelectedLevel] = useState<'All' | CourseLevel>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesCat =
        selectedCategory === 'All' || course.category === selectedCategory;
      const matchesLvl = selectedLevel === 'All' || course.level === selectedLevel;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.instructor.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q);
      return matchesCat && matchesLvl && matchesQuery;
    });
  }, [selectedCategory, selectedLevel, searchQuery]);

  return (
    <>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-sm lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-3xl">
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface">
              Explore Courses
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Browse instructor-led tracks across software engineering, interface design, applied analytics, and cloud reliability.
            </p>
          </div>
        </div>
      </section>

      <section id="categories-bar" className="bg-light-surface py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Filter Controls */}
          <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses, skills, or instructors..."
                  aria-label="Search courses"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface pl-10 pr-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                />
              </div>

              <div className="flex flex-wrap items-center gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface-variant mr-2">
                  Level:
                </span>
                {LEVELS.map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSelectedLevel(level)}
                    className={`px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedLevel === level
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary shadow-sm'
                      : 'bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between">
            <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
              Showing {filteredCourses.length} of {COURSES.length} courses
            </p>
            {(selectedCategory !== 'All' || selectedLevel !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedLevel('All');
                  setSearchQuery('');
                }}
                className="font-label text-label-md text-light-primary hover:text-light-secondary cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Course Grid */}
          {filteredCourses.length === 0 ? (
            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-headline text-title-lg text-light-on-surface">
                No courses match your filters
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Try clearing your search terms or selecting a different category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {filteredCourses.map((course, index) => {
                const isEnrolled = enrolledCourseIds.includes(course.id);
                return (
                  <article
                    key={course.id}
                    className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-0.5 transition-transform duration-200"
                  >
                    <div>
                      {course.imageUrl ? (
                        <div className="aspect-[4/3] bg-light-surface-container-low overflow-hidden border-b border-light-outline-variant">
                          <img
                            src={course.imageUrl}
                            alt={course.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          className={`aspect-[4/3] p-gutter-lg flex flex-col justify-between border-b border-light-outline-variant ${
                            course.accentTone === 'primary'
                              ? 'bg-primary-soft'
                              : 'bg-secondary-soft'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-label-sm text-light-primary tabular-nums">
                              0{index + 1}. Curriculum Track
                            </span>
                            <BookOpen
                              className="w-5 h-5 text-light-primary"
                              aria-hidden="true"
                            />
                          </div>
                          <div>
                            <p className="font-label text-label-md text-light-secondary">
                              {course.category}
                            </p>
                            <p className="font-headline text-title-lg text-light-on-surface mt-1">
                              {course.modules.length} Studio Modules · {course.hoursTotal}h
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                        <div className="flex items-center gap-2 text-body-sm text-light-on-surface-variant">
                          <span>{course.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{course.level}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{course.hoursTotal} hours</span>
                        </div>
                        <h2 className="font-headline text-title-lg text-light-on-surface">
                          {course.title}
                        </h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {course.summary}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface">
                          Instructor: <span className="font-label">{course.instructor}</span>
                        </p>
                      </div>
                    </div>

                    <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                      <div className="flex items-center gap-1.5 text-body-sm text-light-on-surface-variant tabular-nums">
                        <Star
                          className="w-4 h-4 text-rating-gold fill-rating-gold"
                          aria-hidden="true"
                        />
                        <span className="font-label text-label-md text-light-on-surface">
                          {course.rating.toFixed(1)}
                        </span>
                        <span>· {course.price}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectCourse(course)}
                        className={`px-4 py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap cursor-pointer ${
                          isEnrolled
                            ? 'bg-primary-tint text-light-primary'
                            : 'bg-primary-soft text-light-primary hover:bg-primary-tint'
                        }`}
                      >
                        {isEnrolled ? 'Enrolled · Syllabus' : 'View Syllabus'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
