import { useState } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';
import { RouteKey, UserSession } from '../types';

interface NavbarProps {
  activeRoute: RouteKey;
  onNavigate: (route: RouteKey, anchorId?: string) => void;
  session: UserSession | null;
  onLogout: () => void;
}

export function Navbar({ activeRoute, onNavigate, session, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; route: RouteKey; anchorId?: string }[] = [
    { label: 'Home', route: 'home' },
    { label: 'Explore Courses', route: 'courses' },
    { label: 'Categories', route: 'categories', anchorId: 'categories-bar' },
    { label: 'About Us', route: 'about' },
    { label: 'Contact', route: 'contact' },
  ];

  const handleNavClick = (route: RouteKey, anchorId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, anchorId);
  };

  const isNavActive = (route: RouteKey) => {
    if (route === 'categories' && activeRoute === 'categories') return true;
    return activeRoute === route;
  };

  return (
    <header className="sticky top-0 z-50 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary rounded-md cursor-pointer"
        >
          <span className="w-10 h-10 rounded-md bg-gradient-to-br from-light-primary to-light-secondary text-light-on-primary flex items-center justify-center shadow-sm shrink-0">
            <GraduationCap className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-headline text-title-lg text-light-primary whitespace-nowrap shrink-0">
            LearnSphere
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {navItems.map((item) => {
            const active = isNavActive(item.route);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route, item.anchorId)}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-secondary rounded-sm ${
                  active
                    ? 'text-light-primary hover:text-light-secondary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-gutter-sm shrink-0">
          {session ? (
            <>
              <span className="font-label text-label-md text-light-on-surface whitespace-nowrap shrink-0 px-3 py-2">
                {session.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleNavClick('login')}
                className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">Login</span>
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('register')}
                className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary shadow-sm hover:opacity-95 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">Sign Up</span>
              </button>
            </>
          )}
        </div>

        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-primary-soft hover:text-light-primary transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
            {navItems.map((item) => {
              const active = isNavActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route, item.anchorId)}
                  className={`font-label text-label-lg text-left py-2 whitespace-nowrap cursor-pointer ${
                    active ? 'text-light-primary' : 'text-light-on-surface-variant'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center gap-gutter-sm">
              {session ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="flex-1 inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft transition-colors cursor-pointer"
                >
                  <span className="font-label text-label-lg">Sign Out ({session.name})</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => handleNavClick('login')}
                    className="flex-1 inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft transition-colors cursor-pointer"
                  >
                    <span className="font-label text-label-lg">Login</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('register')}
                    className="flex-1 inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <span className="font-label text-label-lg">Sign Up</span>
                  </button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
