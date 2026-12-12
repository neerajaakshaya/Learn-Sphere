import { CheckCircle2, Clock, X } from 'lucide-react';
import { Course } from '../types';

interface CourseModalProps {
  course: Course | null;
  isEnrolled: boolean;
  onClose: () => void;
  onToggleEnroll: (courseId: string) => void;
}

export function CourseModal({
  course,
  isEnrolled,
  onClose,
  onToggleEnroll,
}: CourseModalProps) {
  if (!course) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-inverse-surface/60 p-gutter-md"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg sm:p-gutter-xl shadow-lg flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-2 text-body-sm text-light-on-surface-variant">
              <span>{course.category}</span>
              <span aria-hidden="true">·</span>
              <span>{course.level}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{course.durationWeeks} weeks</span>
            </div>
            <h2
              id="course-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              {course.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close syllabus dialog"
            className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-primary-soft hover:text-light-primary flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant">
          {course.summary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-md">
          <div>
            <p className="font-body text-body-sm text-light-on-surface-variant">Instructor</p>
            <p className="font-label text-label-md text-light-on-surface">{course.instructor}</p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {course.instructorRole}
            </p>
          </div>
          <div>
            <p className="font-body text-body-sm text-light-on-surface-variant">Workload</p>
            <p className="font-label text-label-md text-light-on-surface tabular-nums">
              {course.hoursTotal} Total Hours
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {course.enrolledCount.toLocaleString()} alumni
            </p>
          </div>
          <div>
            <p className="font-body text-body-sm text-light-on-surface-variant">Tuition</p>
            <p className="font-label text-label-md text-light-primary tabular-nums">
              {course.price}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              30-day refund guarantee
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-light-on-surface">
            Course Syllabus
          </h3>
          <div className="flex flex-col gap-gutter-xs">
            {course.modules.map((mod, idx) => (
              <div
                key={mod.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs rounded-lg border border-light-outline-variant px-gutter-md py-3"
              >
                <span className="font-label text-label-md text-light-on-surface">
                  0{idx + 1}. {mod.title}
                </span>
                <span className="inline-flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {mod.duration} · {mod.lessons} lessons
                </span>
              </div>
            ))}
          </div>
        </div>

        {isEnrolled && (
          <div
            role="status"
            className="flex items-center gap-gutter-sm rounded-lg bg-primary-soft border border-primary-tint p-gutter-md"
          >
            <CheckCircle2 className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
            <span className="font-label text-label-md text-light-primary">
              You are enrolled in this course with full lifetime access.
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-2.5 rounded-full bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft transition-colors font-label text-label-lg cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onToggleEnroll(course.id)}
            className="px-gutter-xl py-2.5 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary shadow-sm hover:opacity-95 transition-opacity font-label text-label-lg cursor-pointer"
          >
            {isEnrolled ? 'Remove Enrollment' : `Enroll Now (${course.price})`}
          </button>
        </div>
      </div>
    </div>
  );
}
