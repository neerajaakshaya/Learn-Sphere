export type RouteKey =
  | 'contact'
  | 'home'
  | 'courses'
  | 'categories'
  | 'about'
  | 'certificates'
  | 'login'
  | 'register'
  | 'privacy';

export type CourseCategory =
  | 'Software Engineering'
  | 'Product Design'
  | 'Data & Strategy'
  | 'Cloud Systems';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface CourseModule {
  title: string;
  duration: string;
  lessons: number;
}

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  level: CourseLevel;
  instructor: string;
  instructorRole: string;
  durationWeeks: number;
  hoursTotal: number;
  rating: number;
  enrolledCount: number;
  price: string;
  imageUrl?: string;
  accentTone: 'primary' | 'secondary';
  summary: string;
  modules: CourseModule[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CertificateRecord {
  id: string;
  holderName: string;
  courseTitle: string;
  issuedDate: string;
  instructor: string;
  hoursCompleted: number;
  status: 'Verified' | 'Revoked';
}

export interface UserSession {
  name: string;
  email: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}
