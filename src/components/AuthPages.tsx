import { FormEvent, useState } from 'react';
import { RouteKey, UserSession } from '../types';

interface AuthPageProps {
  mode: 'login' | 'register';
  onAuthenticate: (session: UserSession) => void;
  onNavigate: (route: RouteKey) => void;
}

export function AuthPage({ mode, onAuthenticate, onNavigate }: AuthPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const isRegister = mode === 'register';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isRegister && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError(null);
    const displayName = isRegister
      ? name.trim()
      : email.trim().split('@')[0].replace(/[._]/g, ' ');

    onAuthenticate({
      name: displayName.replace(/\b\w/g, (c) => c.toUpperCase()),
      email: email.trim(),
    });
  };

  return (
    <section className="bg-light-surface-container-low py-section-sm lg:py-section-lg flex-1">
      <div className="max-w-lg mx-auto px-gutter-md sm:px-gutter-lg">
        <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {isRegister ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {isRegister
                ? 'Start tracking enrolled courses and verified certificates.'
                : 'Sign in to access your enrolled LearnSphere courses.'}
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="font-body text-body-sm text-light-error bg-light-surface-container-low border border-light-outline-variant rounded-md px-gutter-md py-2.5"
            >
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
            {isRegister && (
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="auth-name" className="font-label text-label-md text-light-on-surface">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                />
              </div>
            )}

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="auth-email" className="font-label text-label-md text-light-on-surface">
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex.rivera@learnsphere.edu"
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="auth-password" className="font-label text-label-md text-light-on-surface">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary shadow-md hover:opacity-95 transition-opacity font-label text-label-lg cursor-pointer"
            >
              {isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <p className="font-body text-body-sm text-light-on-surface-variant text-center">
            {isRegister ? 'Already have an account? ' : 'New to LearnSphere? '}
            <button
              type="button"
              onClick={() => onNavigate(isRegister ? 'login' : 'register')}
              className="font-label text-light-primary hover:text-light-secondary cursor-pointer"
            >
              {isRegister ? 'Login' : 'Sign Up'}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

export function PrivacyPage({ onNavigate }: { onNavigate: (route: RouteKey) => void }) {
  return (
    <>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-sm lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xs max-w-3xl">
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface">
            Privacy Policy
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            How LearnSphere handles learner records, course progress, and support inquiries.
          </p>
        </div>
      </section>

      <section className="bg-light-surface py-section-sm lg:py-section-lg">
        <div className="max-w-3xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              01. Learner Information
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              LearnSphere collects only the profile, enrollment, and contact details needed to deliver courses, issue completion credentials, and respond to student support inquiries.
            </p>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              02. Credential Verification
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Completion certificates display only the graduate name, completed program title, issuance date, and unique verification identifier when queried via the Verify Certificate portal.
            </p>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              03. Contact & Data Requests
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              To request an export or deletion of your learning records, reach out via our Contact page or email hello@learnsphere.edu.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-gutter-xl py-3 rounded-full bg-primary-soft text-light-primary hover:bg-primary-tint font-label text-label-lg transition-colors cursor-pointer"
            >
              Return to Contact
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
