import { getPublishedMentors } from '../data/mentors';
import './MentorsSection.css';

/**
 * Shared Mentor Showcase Component (Sections 4.7 and 5.5).
 * Reads directly from mentors.js so profiles never need to be entered twice.
 */
export function MentorsSection({
  eyebrow = 'Mentors',
  title = 'Learn from people who build in the real world.',
  variant = 'base',
}) {
  const mentors = getPublishedMentors();
  const isCream = variant === 'cream';

  return (
    <section className={`section ${isCream ? 'section--cream' : 'section--base'} mentors-section`}>
      <div className="container">
        <div className="mentors-section__header" data-reveal>
          <span className="eyebrow">{eyebrow}</span>
          <div className="mentors-section__heading-row">
            <h2 className="section-title">{title}</h2>
            <p className={`prose ${isCream ? 'muted-on-cream' : 'muted-on-dark'}`}>
              Practitioners across brand, product, AI workflows, and career architecture. Published
              mentor profiles update centrally across the entire site.
            </p>
          </div>
        </div>

        <div className="mentors-grid" data-stagger-group>
          {mentors.map((mentor, idx) => (
            <article key={mentor.id} className="mentor-card" data-stagger-item>
              <div
                className="mentor-card__portrait"
                style={{
                  backgroundColor: idx % 2 === 0 ? 'var(--color-accent)' : 'var(--color-surface-deep)',
                  color: 'var(--color-text)',
                }}
                aria-label={`${mentor.name} portrait placeholder`}
              >
                <span className="mentor-card__index">0{idx + 1}</span>
                <span className="mentor-card__initials">{mentor.initials}</span>
                <span className="mentor-card__photo-note">Photo Slot Ready</span>
              </div>

              <div className="mentor-card__body">
                <span className="mentor-card__exp">{mentor.experience}</span>
                <h3 className="mentor-card__name">{mentor.name}</h3>
                <p className="mentor-card__role">{mentor.designation}</p>
                <p className="mentor-card__intro muted-on-dark">{mentor.shortIntro}</p>

                <ul className="mentor-card__tags" aria-label="Areas of expertise">
                  {mentor.expertise.map((skill) => (
                    <li key={skill} className="mentor-card__tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
