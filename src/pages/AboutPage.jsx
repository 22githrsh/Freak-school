import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { aboutContent, homeContent } from '../data/homeContent';
import { useSectionMotion } from '../utils/useEditorialMotion';
import { MentorsSection } from '../components/MentorsSection';
import './AboutPage.css';

export function AboutPage() {
  const pageRef = useRef(null);
  useSectionMotion(pageRef, { hero: true });

  const { intro, problemOpportunity, mvp } = aboutContent;
  const { howWeTeach } = homeContent;

  return (
    <div ref={pageRef} className="about-page">
      {/* 5.1 About FREAK SCHOOL — Introduction */}
      <section className="section section--base about-hero">
        <div className="container">
          <span className="eyebrow" data-hero-reveal>
            {intro.eyebrow}
          </span>
          <h1 className="display-title about-hero__title" data-hero-reveal>
            {intro.title}
          </h1>
          <p className="lead-copy muted-on-dark about-hero__desc" data-hero-reveal>
            {intro.description}
          </p>
        </div>
      </section>

      {/* 5.2 The Problem / Opportunity (No unverified statistics) */}
      <section className="section section--cream">
        <div className="container about-split">
          <div data-reveal>
            <span className="eyebrow">{problemOpportunity.eyebrow}</span>
            <h2 className="section-title" style={{ marginTop: '0.85rem' }}>
              {problemOpportunity.title}
            </h2>
          </div>

          <div className="about-split__body" data-reveal>
            {problemOpportunity.paragraphs.map((p, idx) => (
              <p key={idx} className="lead-copy muted-on-cream">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 5.3 Mission, Vision & Philosophy */}
      <section className="section section--base">
        <div className="container">
          <div data-reveal style={{ marginBottom: '2.5rem' }}>
            <span className="eyebrow">Mission, Vision & Philosophy</span>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              What drives every programme and tool we build.
            </h2>
          </div>

          <div className="mvp-grid" data-stagger-group>
            {mvp.map((item, idx) => (
              <article key={item.label} className="mvp-card" data-stagger-item>
                <span className="mvp-card__index">0{idx + 1} / {item.label}</span>
                <h3 className="mvp-card__title">{item.title}</h3>
                <p className="muted-on-dark">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5.4 Our Learning Approach */}
      <section className="section section--deep">
        <div className="container">
          <div data-reveal style={{ marginBottom: '2.5rem' }}>
            <span className="eyebrow">Our Learning Approach</span>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Applied execution across projects, cases, and industry tools.
            </h2>
          </div>

          <div className="approach-grid" data-stagger-group>
            {howWeTeach.pillars.map((pillar) => (
              <article key={pillar.number} className="approach-item" data-stagger-item>
                <span className="approach-item__num">{pillar.number}</span>
                <h3 className="approach-item__title">{pillar.title}</h3>
                <p className="muted-on-dark">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5.5 Meet Our Mentors (Shared single source of truth component) */}
      <MentorsSection
        eyebrow="Meet Our Mentors"
        title="The practitioners behind FREAK SCHOOL."
        variant="base"
      />

      {/* 5.6 Final CTA */}
      <section className="section section--accent">
        <div className="container about-cta" data-reveal>
          <span className="eyebrow">Take the Next Step</span>
          <h2 className="display-title">Put practical skills into motion.</h2>
          <div className="about-cta__actions">
            <Link to="/programmes" className="btn btn--cream">
              Explore Programmes <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/toolkit" className="btn btn--outline-light">
              Explore FREAK Toolkit <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/enquiry" className="btn btn--base">
              Contact / Enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
