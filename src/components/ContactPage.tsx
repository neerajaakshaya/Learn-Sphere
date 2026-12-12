import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CONTACT_FAQS } from '../data/learnsphereData';
import { ContactSubmission } from '../types';

interface ContactPageProps {
  onAddSubmission: (submission: ContactSubmission) => void;
  recentSubmissions: ContactSubmission[];
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage({ onAddSubmission, recentSubmissions }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(CONTACT_FAQS[0].id);
  const [activeSocialNotice, setActiveSocialNotice] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailTrimmed = email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Please enter your message.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedSuccess(false);
      return;
    }

    onAddSubmission({
      id: `MSG-${Date.now().toString().slice(-5)}`,
      name: name.trim(),
      email: emailTrimmed,
      subject: subject.trim(),
      message: message.trim(),
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });

    setSubmittedSuccess(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-sm lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-3xl">
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface">
              Contact Us
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Have a question about courses, team licensing, or student support? Send us a message and our team will respond within one business day.
            </p>
          </div>
        </div>
      </section>

      {/* Two-Column Contact Form & Info */}
      <section id="contact-main" className="bg-light-surface py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Send a Message
            </h2>

            {submittedSuccess && (
              <div
                id="contact-success"
                role="status"
                className="flex rounded-lg bg-primary-soft border border-primary-tint p-gutter-md items-center gap-gutter-sm"
              >
                <CheckCircle2
                  className="w-5 h-5 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-label-md text-light-primary">
                  Thanks! Your message has been sent to LearnSphere Support.
                </span>
              </div>
            )}

            <form id="contact-form" noValidate onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="c-name" className="font-label text-label-md text-light-on-surface">
                    Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Alex Rivera"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                  />
                  {errors.name && (
                    <p className="font-body text-body-sm text-light-error">{errors.name}</p>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="c-email" className="font-label text-label-md text-light-on-surface">
                    Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="alex.rivera@learnsphere.edu"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                  />
                  {errors.email && (
                    <p className="font-body text-body-sm text-light-error">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="c-subject" className="font-label text-label-md text-light-on-surface">
                  Subject
                </label>
                <input
                  id="c-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Course enrollment or certificate question"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                />
                {errors.subject && (
                  <p className="font-body text-body-sm text-light-error">{errors.subject}</p>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="c-message" className="font-label text-label-md text-light-on-surface">
                  Message
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell us how we can help..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                />
                {errors.message && (
                  <p className="font-body text-body-sm text-light-error">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="self-start px-gutter-xl py-3.5 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary shadow-md hover:opacity-95 hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap cursor-pointer"
              >
                <span className="font-label text-label-lg">Submit Message</span>
              </button>
            </form>

            {recentSubmissions.length > 0 && (
              <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
                <p className="font-label text-label-md text-light-on-surface">
                  Recent Inquiries ({recentSubmissions.length})
                </p>
                <ul className="flex flex-col gap-gutter-xs">
                  {recentSubmissions.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-gutter-sm rounded-md bg-light-surface-container-low px-gutter-md py-2.5 text-body-sm text-light-on-surface-variant"
                    >
                      <span className="font-label text-label-md text-light-on-surface truncate max-w-xs">
                        {item.subject}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {item.id} · Sent at {item.submittedAt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Contact Details & Social Links (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Direct Contact
              </h2>

              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <span className="w-10 h-10 rounded-md bg-primary-soft text-light-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface">
                      Email Support
                    </p>
                    <a
                      href="mailto:hello@learnsphere.edu"
                      className="block font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors"
                    >
                      hello@learnsphere.edu
                    </a>
                    <a
                      href="mailto:support@learnsphere.edu"
                      className="block font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
                    >
                      support@learnsphere.edu
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md">
                  <span className="w-10 h-10 rounded-md bg-secondary-soft text-light-secondary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface">Phone</p>
                    <a
                      href="tel:+14158904320"
                      className="block font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors tabular-nums"
                    >
                      +1 (415) 890-4320
                    </a>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Mon–Fri, 9:00 AM – 6:00 PM PST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md">
                  <span className="w-10 h-10 rounded-md bg-primary-soft text-light-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface">
                      Headquarters
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      548 Market St, Suite 420
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      San Francisco, CA 94104
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
                <p className="font-label text-label-md text-light-on-surface">Connect With Us</p>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSocialNotice('Follow @LearnSphereEdu on X / Twitter for daily course releases and live workshops.')
                    }
                    className="inline-flex items-center gap-gutter-xs px-3.5 py-2 rounded-full bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span className="font-label text-label-sm">X / Twitter</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSocialNotice('Connect with LearnSphere on LinkedIn for enterprise training partnerships and alumni outcomes.')
                    }
                    className="inline-flex items-center gap-gutter-xs px-3.5 py-2 rounded-full bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    <span className="font-label text-label-sm">LinkedIn</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSocialNotice('Watch open lectures and design critiques on the LearnSphere YouTube channel.')
                    }
                    className="inline-flex items-center gap-gutter-xs px-3.5 py-2 rounded-full bg-light-surface border border-light-outline-variant text-light-primary hover:bg-primary-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    <span className="font-label text-label-sm">YouTube</span>
                  </button>
                </div>
                {activeSocialNotice && (
                  <p className="font-body text-body-sm text-light-primary bg-primary-soft border border-primary-tint rounded-md px-3 py-2">
                    {activeSocialNotice}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="bg-light-surface-container-low border-t border-light-outline-variant py-section-sm lg:py-section-lg"
      >
        <div className="max-w-4xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="text-center flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Quick answers about enrollment, certificates, and course access.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {CONTACT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-light-surface rounded-lg border border-light-outline-variant overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => handleToggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-left hover:bg-primary-soft transition-colors duration-150 cursor-pointer"
                  >
                    <span className="font-headline text-title-md text-light-on-surface">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp
                        className="w-5 h-5 text-light-primary shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className="w-5 h-5 text-light-primary shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-gutter-lg pb-gutter-md">
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
