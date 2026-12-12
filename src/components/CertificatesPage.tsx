import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CERTIFICATES } from '../data/learnsphereData';
import { CertificateRecord } from '../types';

export function CertificatesPage() {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState<CertificateRecord | 'not-found' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const lookupCertificate = (idToSearch: string) => {
    const normalized = idToSearch.trim().toUpperCase();
    if (!normalized) {
      setError('Please enter a certificate ID.');
      setResult(null);
      return;
    }
    setError(null);
    const match = CERTIFICATES.find((c) => c.id.toUpperCase() === normalized);
    setResult(match ?? 'not-found');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    lookupCertificate(certId);
  };

  return (
    <>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-sm lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xs max-w-3xl">
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface">
            Verify Certificate
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Employers and academic institutions can confirm the authenticity of any LearnSphere completion credential using its unique ID.
          </p>
        </div>
      </section>

      <section className="bg-light-surface py-section-sm lg:py-section-lg">
        <div className="max-w-3xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-10 h-10 rounded-md bg-primary-soft text-light-primary flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Credential Lookup
              </h2>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-gutter-md">
              <div className="flex-1 flex flex-col gap-gutter-xs">
                <label htmlFor="cert-id" className="sr-only">
                  Certificate ID
                </label>
                <input
                  id="cert-id"
                  type="text"
                  value={certId}
                  onChange={(e) => {
                    setCertId(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter ID (e.g. LS-2026-8492)"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-3 font-mono text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                />
                {error && <p className="font-body text-body-sm text-light-error">{error}</p>}
              </div>
              <button
                type="submit"
                className="self-start px-gutter-xl py-3 rounded-full bg-gradient-to-r from-light-primary to-light-secondary text-light-on-primary shadow-md hover:opacity-95 transition-opacity font-label text-label-lg whitespace-nowrap cursor-pointer"
              >
                Verify Credential
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-gutter-sm text-body-sm text-light-on-surface-variant">
              <span>Sample IDs:</span>
              {CERTIFICATES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => {
                    setCertId(sample.id);
                    lookupCertificate(sample.id);
                  }}
                  className="font-mono text-label-sm px-2.5 py-1 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-primary hover:bg-primary-soft transition-colors cursor-pointer"
                >
                  {sample.id}
                </button>
              ))}
            </div>

            {result === 'not-found' && (
              <div
                role="status"
                className="flex items-start gap-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md"
              >
                <AlertCircle className="w-5 h-5 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-label text-label-md text-light-error">
                    Certificate Not Found
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    No credential matched that ID. Check the formatting (LS-YYYY-XXXX) or contact support@learnsphere.edu.
                  </p>
                </div>
              </div>
            )}

            {result && result !== 'not-found' && (
              <div
                role="status"
                className="rounded-xl bg-primary-soft border border-primary-tint p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm text-light-primary">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
                  <span className="font-label text-label-lg text-success">
                    Verified LearnSphere Credential
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Graduate Name
                    </p>
                    <p className="font-headline text-title-md text-light-on-surface">
                      {result.holderName}
                    </p>
                  </div>
                  <div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Certificate ID
                    </p>
                    <p className="font-mono text-body-md text-light-primary tabular-nums">
                      {result.id}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Program Completed
                    </p>
                    <p className="font-label text-label-lg text-light-on-surface">
                      {result.courseTitle}
                    </p>
                  </div>
                  <div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Lead Instructor
                    </p>
                    <p className="font-body text-body-md text-light-on-surface">
                      {result.instructor}
                    </p>
                  </div>
                  <div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Issued Date · Hours
                    </p>
                    <p className="font-body text-body-md text-light-on-surface tabular-nums">
                      {result.issuedDate} · {result.hoursCompleted}h
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
