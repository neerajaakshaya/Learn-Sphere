import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AuthPage, PrivacyPage } from './components/AuthPages';
import { CertificatesPage } from './components/CertificatesPage';
import { ContactPage } from './components/ContactPage';
import { CourseModal } from './components/CourseModal';
import { CoursesPage } from './components/CoursesPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ContactSubmission, Course, RouteKey, UserSession } from './types';

const ROUTE_TITLES: Record<RouteKey, string> = {
  contact: 'Contact Us — LearnSphere',
  home: 'LearnSphere — Practical Online Learning',
  courses: 'Explore Courses — LearnSphere',
  categories: 'Course Categories — LearnSphere',
  about: 'About Us — LearnSphere',
  certificates: 'Verify Certificate — LearnSphere',
  login: 'Login — LearnSphere',
  register: 'Sign Up — LearnSphere',
  privacy: 'Privacy Policy — LearnSphere',
};

const VALID_ROUTES = new Set<RouteKey>([
  'contact',
  'home',
  'courses',
  'categories',
  'about',
  'certificates',
  'login',
  'register',
  'privacy',
]);

function readInitialRoute(): RouteKey {
  const rawHash = window.location.hash.replace(/^#/, '');
  if (rawHash === 'faq' || rawHash === 'contact-main') return 'contact';
  if (rawHash === 'categories-bar') return 'categories';
  if (VALID_ROUTES.has(rawHash as RouteKey)) {
    return rawHash as RouteKey;
  }
  return 'contact';
}

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RouteKey>(readInitialRoute);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(() =>
    readStoredJson<string[]>('learnsphere_enrolled', []),
  );
  const [recentSubmissions, setRecentSubmissions] = useState<ContactSubmission[]>(() =>
    readStoredJson<ContactSubmission[]>('learnsphere_submissions', []),
  );
  const [session, setSession] = useState<UserSession | null>(() =>
    readStoredJson<UserSession | null>('learnsphere_session', null),
  );

  useEffect(() => {
    document.title = ROUTE_TITLES[activeRoute];
  }, [activeRoute]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveRoute(readInitialRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (route: RouteKey, anchorId?: string) => {
    setActiveRoute(route);
    window.history.replaceState(null, '', `#${route}`);

    requestAnimationFrame(() => {
      if (anchorId) {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const handleToggleEnroll = (courseId: string) => {
    setEnrolledCourseIds((prev) => {
      const next = prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId];
      try {
        window.localStorage.setItem('learnsphere_enrolled', JSON.stringify(next));
      } catch {
        // ignore storage quota issues
      }
      return next;
    });
  };

  const handleAddSubmission = (submission: ContactSubmission) => {
    setRecentSubmissions((prev) => {
      const next = [submission, ...prev];
      try {
        window.localStorage.setItem('learnsphere_submissions', JSON.stringify(next));
      } catch {
        // ignore storage quota issues
      }
      return next;
    });
  };

  const handleAuthenticate = (nextSession: UserSession) => {
    setSession(nextSession);
    try {
      window.localStorage.setItem('learnsphere_session', JSON.stringify(nextSession));
    } catch {
      // ignore storage quota issues
    }
    handleNavigate('courses');
  };

  const handleLogout = () => {
    setSession(null);
    try {
      window.localStorage.removeItem('learnsphere_session');
    } catch {
      // ignore storage quota issues
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        session={session}
        onLogout={handleLogout}
      />

      <main className="flex-1 flex flex-col">
        {activeRoute === 'contact' && (
          <ContactPage
            onAddSubmission={handleAddSubmission}
            recentSubmissions={recentSubmissions}
          />
        )}

        {activeRoute === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectCourse={setSelectedCourse}
            enrolledCourseIds={enrolledCourseIds}
          />
        )}

        {(activeRoute === 'courses' || activeRoute === 'categories') && (
          <CoursesPage
            onSelectCourse={setSelectedCourse}
            enrolledCourseIds={enrolledCourseIds}
            focusCategories={activeRoute === 'categories'}
          />
        )}

        {activeRoute === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {activeRoute === 'certificates' && <CertificatesPage />}

        {(activeRoute === 'login' || activeRoute === 'register') && (
          <AuthPage
            mode={activeRoute}
            onAuthenticate={handleAuthenticate}
            onNavigate={handleNavigate}
          />
        )}

        {activeRoute === 'privacy' && <PrivacyPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CourseModal
        course={selectedCourse}
        isEnrolled={
          selectedCourse ? enrolledCourseIds.includes(selectedCourse.id) : false
        }
        onClose={() => setSelectedCourse(null)}
        onToggleEnroll={handleToggleEnroll}
      />
    </div>
  );
}
