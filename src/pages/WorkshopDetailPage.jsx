import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, MapPin } from 'lucide-react';
import { getWorkshopBySlug } from '../data/workshops';
import { useSectionMotion } from '../utils/useEditorialMotion';
import './ProgrammeDetailPage.css';

export function WorkshopDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  useSectionMotion(pageRef, { hero: true });

  const workshop = getWorkshopBySlug(slug);

  if (!workshop) {
    return (
      <section className="section section--base">
        <div className="container">
          <h1 className="display-title">Workshop not found.</h1>
          <Link to="/workshops" className="btn btn--cream" style={{ marginTop: '1.5rem' }}>
            Back to Upcoming Workshops
          </Link>
        </div>
      </section>
    );
  }

  const regUrl = `/enquiry?workshop=${encodeURIComponent(`Workshop: ${workshop.title}`)}&type=${encodeURIComponent('Workshop Registration')}`;

  return (
    <div ref={pageRef}>
      {/* 10.3 Workshop Overview */}
      <section className="section section--base">
        <div className="container">
          <Link to="/workshops" className="back-link" data-hero-reveal>
            <ArrowLeft size={16} aria-hidden="true" /> Upcoming Workshops
          </Link>
          <span className="eyebrow" data-hero-reveal>
            Workshop Details
          </span>
          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '22ch' }} data-hero-reveal>
            {workshop.title}
          </h1>
          <p className="lead-copy muted-on-dark" style={{ marginTop: '1.25rem' }} data-hero-reveal>
            {workshop.overview}
          </p>

          <div style={{ marginTop: '2rem' }} data-hero-reveal>
            <Link to={regUrl} className="btn btn--primary">
              Register / Enquire for Workshop <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container pd-two-col">
          <div className="pd-panel" data-reveal>
            <span className="eyebrow">What Participants Will Learn</span>
            <ul className="pd-check-list">
              {workshop.whatYouWillLearn.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <span className="eyebrow" style={{ marginTop: '1rem' }}>
              Who Should Attend
            </span>
            <ul className="pd-check-list">
              {workshop.whoShouldAttend.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pd-panel" data-reveal>
            <span className="eyebrow">Topics & Practical Exercises</span>
            <h2 className="pd-panel__title">Topics covered</h2>
            <ul className="pd-check-list">
              {workshop.topicsCovered.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 className="pd-panel__title" style={{ marginTop: '0.75rem' }}>
              Activities & Exercises
            </h2>
            <ul className="pd-check-list">
              {workshop.activities.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
              <dl className="pd-dl">
                <div>
                  <dt>
                    <Calendar size={14} aria-hidden="true" /> Date & Time
                  </dt>
                  <dd>{workshop.dateTimeLabel}</dd>
                </div>
                <div>
                  <dt>
                    <Clock size={14} aria-hidden="true" /> Duration
                  </dt>
                  <dd>{workshop.durationLabel}</dd>
                </div>
                <div>
                  <dt>
                    <MapPin size={14} aria-hidden="true" /> Format & Joining
                  </dt>
                  <dd>
                    {workshop.format} — {workshop.locationOrInstructions}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--accent">
        <div className="container pd-final-cta" data-reveal>
          <span className="eyebrow">10.4 • Workshop Registration</span>
          <h2 className="display-title">Ready to join this session?</h2>
          <Link to={regUrl} className="btn btn--cream">
            Proceed to Registration / Enquiry <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
