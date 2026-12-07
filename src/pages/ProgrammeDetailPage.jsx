import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Clock, MonitorSmartphone } from 'lucide-react';
import { getProgrammeBySlug } from '../data/programmes';
import { trackCtaClick } from '../data/siteConfig';
import { useSectionMotion } from '../utils/useEditorialMotion';
import './ProgrammeDetailPage.css';

export function ProgrammeDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  useSectionMotion(pageRef, { hero: true });

  const programme = getProgrammeBySlug(slug);

  if (!programme) {
    return (
      <section className="section section--base">
        <div className="container">
          <h1 className="display-title">Programme not found.</h1>
          <p className="lead-copy muted-on-dark" style={{ marginTop: '1rem' }}>
            This programme may be unpublished or moved. Browse all currently published programmes
            below.
          </p>
          <Link to="/programmes" className="btn btn--cream" style={{ marginTop: '1.5rem' }}>
            Back to Programmes
          </Link>
        </div>
      </section>
    );
  }

  const enquiryUrl = `/enquiry?programme=${encodeURIComponent(`Programme: ${programme.name}`)}&type=${encodeURIComponent('Programme Enquiry / Application')}`;

  return (
    <div ref={pageRef}>
      {/* 9.1 Programme Overview Hero */}
      <section className="section section--base">
        <div className="container">
          <Link to="/programmes" className="back-link" data-hero-reveal>
            <ArrowLeft size={16} aria-hidden="true" /> All Programmes
          </Link>

          <div className="pd-hero-meta" data-hero-reveal>
            <span className="meta-tag">{programme.code}</span>
            <span className="meta-tag">{programme.category}</span>
          </div>

          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '22ch' }} data-hero-reveal>
            {programme.name}
          </h1>
          <p className="lead-copy muted-on-dark" style={{ marginTop: '1.25rem' }} data-hero-reveal>
            {programme.overview}
          </p>

          <div style={{ marginTop: '2rem' }} data-hero-reveal>
            <Link
              to={enquiryUrl}
              className="btn btn--primary"
              onClick={() => trackCtaClick('programme_detail_hero_enquire', { slug: programme.slug })}
            >
              Enquire / Apply Now <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9.2 Who Should Attend & 9.3 What You'll Learn */}
      <section className="section section--deep">
        <div className="container pd-two-col">
          <div className="pd-panel" data-reveal>
            <span className="eyebrow">9.2 • Who Should Attend?</span>
            <h2 className="pd-panel__title">Built for motivated learners</h2>
            <ul className="pd-check-list">
              {programme.whoShouldAttend.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="pd-prereq muted-on-dark">
              <strong style={{ color: 'var(--color-text)' }}>Prerequisites:</strong> {programme.prerequisites}
            </p>
          </div>

          <div className="pd-panel" data-reveal>
            <span className="eyebrow">9.3 • What You’ll Learn</span>
            <h2 className="pd-panel__title">Concrete learning outcomes</h2>
            <ul className="pd-check-list">
              {programme.learningOutcomes.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9.4 Detailed Curriculum / Modules (Accessible expandable panels) */}
      <section className="section section--base">
        <div className="container">
          <div data-reveal style={{ marginBottom: '2rem' }}>
            <span className="eyebrow">9.4 • Detailed Curriculum</span>
            <h2 className="section-title" style={{ marginTop: '0.7rem' }}>
              Module-by-module breakdown
            </h2>
          </div>

          <div className="pd-accordion-list" data-stagger-group>
            {programme.curriculum.map((mod, idx) => (
              <details key={mod.moduleNumber} className="pd-accordion" open={idx === 0} data-stagger-item>
                <summary className="pd-accordion__summary">
                  <div className="pd-accordion__left">
                    <span className="pd-accordion__num">Module {mod.moduleNumber}</span>
                    <span className="pd-accordion__title">{mod.title}</span>
                  </div>
                  <ChevronDown className="pd-accordion__chevron" size={20} aria-hidden="true" />
                </summary>
                <div className="pd-accordion__body">
                  <p className="prose muted-on-dark">{mod.explanation}</p>
                  <div className="pd-accordion__meta">
                    <div>
                      <strong>Topics covered:</strong>
                      <ul className="muted-on-dark">
                        {mod.topics.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <strong>Learning objective:</strong>
                      <p className="muted-on-dark">{mod.objective}</p>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9.5 Practical Projects & Assignments */}
      <section className="section section--deep">
        <div className="container">
          <div data-reveal style={{ marginBottom: '2rem' }}>
            <span className="eyebrow">9.5 • Practical Projects & Assignments</span>
            <h2 className="section-title" style={{ marginTop: '0.7rem' }}>
              What you will actually build
            </h2>
          </div>

          <div className="pd-two-col" data-stagger-group>
            {programme.projects.map((proj) => (
              <article key={proj.title} className="pd-dark-card" data-stagger-item>
                <h3>{proj.title}</h3>
                <p className="muted-on-dark">{proj.description}</p>
                <div className="pd-dark-card__output">
                  <span>Expected output:</span> {proj.expectedOutput}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9.6 Duration & 9.7 Learning Format */}
      <section className="section section--base">
        <div className="container pd-two-col">
          <div className="pd-panel" data-reveal>
            <span className="eyebrow">
              <Clock size={14} aria-hidden="true" /> 9.6 • Programme Duration
            </span>
            <h2 className="pd-panel__title">Schedule & Cohort Details</h2>
            <dl className="pd-dl">
              <div>
                <dt>Total duration</dt>
                <dd>{programme.durationDetails.totalDuration}</dd>
              </div>
              <div>
                <dt>Number of sessions</dt>
                <dd>{programme.durationDetails.sessionsCount}</dd>
              </div>
              <div>
                <dt>Session length</dt>
                <dd>{programme.durationDetails.sessionLength}</dd>
              </div>
              <div>
                <dt>Cohort schedule</dt>
                <dd>{programme.durationDetails.schedule}</dd>
              </div>
              <div>
                <dt>Cohort dates</dt>
                <dd>{programme.durationDetails.cohortDates}</dd>
              </div>
            </dl>
          </div>

          <div className="pd-panel" data-reveal>
            <span className="eyebrow">
              <MonitorSmartphone size={14} aria-hidden="true" /> 9.7 • Learning Format
            </span>
            <h2 className="pd-panel__title">{programme.format}</h2>
            <p className="muted-on-dark prose">{programme.locationDetails}</p>

            {/* 9.8 Skills You'll Develop */}
            <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)' }}>
              <span className="eyebrow">9.8 • Skills You’ll Develop</span>
              <div className="pd-skills">
                {programme.skills.map((skill) => (
                  <span key={skill} className="pd-skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9.9 Career Opportunities / Practical Applications & 9.10 FAQs */}
      <section className="section section--deep">
        <div className="container pd-two-col">
          <div data-reveal>
            <span className="eyebrow">9.9 • Practical Applications</span>
            <h2 className="section-title" style={{ marginTop: '0.7rem', marginBottom: '1.25rem' }}>
              Where these capabilities apply
            </h2>
            <ul className="pd-check-list">
              {programme.careerApplications.map((app) => (
                <li key={app}>
                  <Check size={17} aria-hidden="true" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
            <p className="muted-on-dark" style={{ marginTop: '1rem', fontSize: '0.88rem' }}>
              Note: FREAK SCHOOL focuses on applied capability building and does not promise
              guaranteed jobs or placements.
            </p>
          </div>

          <div data-reveal>
            <span className="eyebrow">9.10 • FAQs</span>
            <h2 className="section-title" style={{ marginTop: '0.7rem', marginBottom: '1.25rem' }}>
              Programme questions
            </h2>
            <div className="pd-accordion-list">
              {programme.faqs.map((faq) => (
                <details key={faq.question} className="pd-accordion">
                  <summary className="pd-accordion__summary">
                    <span className="pd-accordion__title">{faq.question}</span>
                    <ChevronDown className="pd-accordion__chevron" size={18} aria-hidden="true" />
                  </summary>
                  <div className="pd-accordion__body">
                    <p className="muted-on-dark">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9.11 Enquire / Apply Now */}
      <section className="section section--accent">
        <div className="container pd-final-cta" data-reveal>
          <span className="eyebrow">9.11 • Enquire / Apply Now</span>
          <h2 className="display-title">Interested in {programme.name.replace(' (Placeholder Title)', '')}?</h2>
          <p className="lead-copy" style={{ opacity: 0.92 }}>
            Proceed to the enquiry form—this programme will be pre-selected automatically so our
            team can share confirmed cohort updates with you.
          </p>
          <Link
            to={enquiryUrl}
            className="btn btn--cream"
            onClick={() => trackCtaClick('programme_detail_bottom_enquire', { slug: programme.slug })}
          >
            Enquire / Apply for This Programme <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
