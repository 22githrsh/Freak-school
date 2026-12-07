import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSectionMotion } from '../utils/useEditorialMotion';
import { EnquiryForm } from '../components/EnquiryForm';

export function EnquiryPage() {
  const pageRef = useRef(null);
  const [searchParams] = useSearchParams();
  useSectionMotion(pageRef, { hero: true });

  const programmeParam = searchParams.get('programme') || '';
  const workshopParam = searchParams.get('workshop') || '';
  const typeParam = searchParams.get('type') || '';

  const preselectedInterest = programmeParam || workshopParam;
  const contextLabel = programmeParam
    ? `Carrying selected programme: ${programmeParam}`
    : workshopParam
      ? `Carrying selected workshop: ${workshopParam}`
      : '';

  return (
    <div ref={pageRef}>
      <section className="section section--base">
        <div className="container">
          <span className="eyebrow" data-hero-reveal>
            Section 12 • Common Enquiry Form
          </span>
          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '18ch' }} data-hero-reveal>
            Tell us what you want to explore.
          </h1>
          <p className="lead-copy muted-on-dark" style={{ marginTop: '1.25rem' }} data-hero-reveal>
            Share your academic or professional background and the programme or workshop you are
            interested in.
          </p>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container" style={{ maxWidth: '920px' }}>
          <div
            style={{
              padding: 'clamp(1.5rem, 3.5vw, 2.75rem)',
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
              border: '1.5px solid var(--border-card)',
            }}
            data-reveal
          >
            <EnquiryForm
              preselectedInterest={preselectedInterest}
              preselectedType={typeParam}
              contextLabel={contextLabel}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
