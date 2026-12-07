import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import { getUpcomingWorkshops } from '../data/workshops';
import { useSectionMotion } from '../utils/useEditorialMotion';
import './WorkshopsPage.css';

export function WorkshopsPage() {
  const pageRef = useRef(null);
  useSectionMotion(pageRef, { hero: true });

  const upcoming = getUpcomingWorkshops();

  return (
    <div ref={pageRef}>
      {/* 10.1 Workshop Introduction */}
      <section className="section section--base">
        <div className="container">
          <span className="eyebrow" data-hero-reveal>
            FREAK SCHOOL Workshops
          </span>
          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '18ch' }} data-hero-reveal>
            Focused sessions built around doing, not listening.
          </h1>
          <p className="lead-copy muted-on-dark" style={{ marginTop: '1.35rem' }} data-hero-reveal>
            Short, practical workshops exploring brand positioning, applied AI workflows, and real
            product teardowns. Only published, upcoming workshops are listed here.
          </p>
        </div>
      </section>

      {/* 10.2 Upcoming Workshops */}
      <section className="section section--deep">
        <div className="container">
          <div data-reveal style={{ marginBottom: '2rem' }}>
            <span className="eyebrow">10.2 • Upcoming Workshops</span>
            <h2 className="section-title" style={{ marginTop: '0.7rem' }}>
              Reserve your seat or enquire
            </h2>
          </div>

          <div className="ws-grid" data-stagger-group>
            {upcoming.map((ws, idx) => (
              <article key={ws.id} className="ws-card" data-stagger-item>
                <div className="ws-card__top">
                  <span className="meta-tag" style={{ borderColor: 'var(--color-accent)', color: 'var(--color-cream)' }}>
                    Workshop 0{idx + 1}
                  </span>
                  <span className="ws-card__format">{ws.format}</span>
                </div>

                <h3 className="ws-card__title">{ws.title}</h3>
                <p className="muted-on-dark">{ws.shortDescription}</p>

                <ul className="ws-card__meta">
                  <li>
                    <Calendar size={15} aria-hidden="true" /> {ws.dateTimeLabel}
                  </li>
                  <li>
                    <Clock size={15} aria-hidden="true" /> {ws.durationLabel}
                  </li>
                  <li>
                    <MapPin size={15} aria-hidden="true" /> {ws.locationOrInstructions}
                  </li>
                </ul>

                <div className="ws-card__actions">
                  <Link to={`/workshops/${ws.slug}`} className="btn btn--outline-light btn--sm">
                    View Details
                  </Link>
                  <Link
                    to={`/enquiry?workshop=${encodeURIComponent(`Workshop: ${ws.title}`)}&type=${encodeURIComponent('Workshop Registration')}`}
                    className="btn btn--primary btn--sm"
                  >
                    Register / Enquire <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
