import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getPublishedProgrammes, programmeCategories } from '../data/programmes';
import { useSectionMotion } from '../utils/useEditorialMotion';
import './ProgrammesPage.css';

export function ProgrammesPage() {
  const pageRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  useSectionMotion(pageRef, { hero: true });

  const published = useMemo(() => getPublishedProgrammes(), []);
  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return published;
    return published.filter((p) => p.category === selectedCategory);
  }, [published, selectedCategory]);

  return (
    <div ref={pageRef}>
      {/* 8.1 Programme Introduction */}
      <section className="section section--cream">
        <div className="container">
          <span className="eyebrow" data-hero-reveal>
            FREAK SCHOOL Programmes
          </span>
          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '18ch' }} data-hero-reveal>
            Built for practical fluency, not passive attendance.
          </h1>
          <p className="lead-copy muted-on-light" style={{ marginTop: '1.35rem' }} data-hero-reveal>
            Explore our portfolio of practical programmes for management students, first-year
            engineering students, working professionals, and aspiring entrepreneurs. Only published
            programmes are displayed; unconfirmed dates or durations are never presented as final.
          </p>
        </div>
      </section>

      {/* 8.2 Categories & 8.3 Programme Cards */}
      <section className="section section--white">
        <div className="container">
          <div className="prog-filter-bar" role="tablist" aria-label="Filter programmes by category">
            {programmeCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`prog-filter-pill ${selectedCategory === cat ? 'prog-filter-pill--active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="prog-listing-grid" data-stagger-group>
            {filtered.map((prog, idx) => (
              <article key={prog.id} className="prog-card" data-stagger-item>
                <div className={`prog-card__banner prog-card__banner--${prog.visualTheme}`}>
                  <span className="prog-card__code">{prog.code}</span>
                  <span className="prog-card__cat">{prog.category}</span>
                  <span className="prog-card__index">0{idx + 1}</span>
                </div>

                <div className="prog-card__body">
                  <h2 className="prog-card__title">{prog.name}</h2>
                  <p className="muted-on-dark">{prog.shortDescription}</p>

                  <div className="prog-card__details">
                    {prog.audienceConfirmed && (
                      <div>
                        <span className="prog-card__detail-label">Audience</span>
                        <span>{prog.audienceSummary}</span>
                      </div>
                    )}
                    {prog.formatConfirmed && (
                      <div>
                        <span className="prog-card__detail-label">Format</span>
                        <span>{prog.format}</span>
                      </div>
                    )}
                    {prog.durationConfirmed && (
                      <div>
                        <span className="prog-card__detail-label">Duration</span>
                        <span>{prog.durationLabel}</span>
                      </div>
                    )}
                  </div>

                  <div className="prog-card__footer">
                    <Link to={`/programmes/${prog.slug}`} className="btn btn--primary btn--sm">
                      Explore Programme <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
