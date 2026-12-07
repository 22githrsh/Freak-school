import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, Calendar, Sparkles } from 'lucide-react';
import { siteConfig, trackCtaClick } from '../data/siteConfig';
import { useSectionMotion } from '../utils/useEditorialMotion';
import './CommunityPage.css';

const FUTURE_COMMUNITY_SLOTS = [
  {
    id: 'slot-initiatives',
    published: true,
    status: 'Upcoming Module',
    title: 'Student Initiatives & Peer Teardowns',
    description:
      'Space reserved for student-led product teardowns, brand critiques, and collaborative learning challenges.',
  },
  {
    id: 'slot-events',
    published: true,
    status: 'Upcoming Module',
    title: 'Community Learning Events & Announcements',
    description:
      'Updates on open sessions, campus meetups, and toolkit launches will appear here as announced.',
  },
];

export function CommunityPage() {
  const pageRef = useRef(null);
  useSectionMotion(pageRef, { hero: true });

  return (
    <div ref={pageRef}>
      {/* 13.1 Community Introduction */}
      <section className="section section--cream">
        <div className="container">
          <span className="eyebrow" data-hero-reveal>
            FREAK Community
          </span>
          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '18ch' }} data-hero-reveal>
            Connect with learners who build beyond the syllabus.
          </h1>
          <p className="lead-copy muted-on-light" style={{ marginTop: '1.35rem' }} data-hero-reveal>
            FREAK Community brings together management students, first-year engineering students,
            working professionals, and aspiring entrepreneurs for practical discussions, peer
            learning, and early updates on workshops and free tools.
          </p>
        </div>
      </section>

      {/* 13.2 WhatsApp Community & 13.3 Social Media Community */}
      <section className="section section--white">
        <div className="container community-split">
          <div className="community-card community-card--primary" data-reveal>
            <span className="eyebrow">13.2 • WhatsApp Community</span>
            <h2 className="section-title">Join the FREAK WhatsApp Community</h2>
            <p className="prose muted-on-light">
              Get direct notifications for upcoming live workshops, practical prompts, community
              discussions, and new FREAK Toolkit releases. Links are managed centrally via site
              configuration.
            </p>
            <div>
              <a
                href={siteConfig.communityLinks.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
                onClick={() => trackCtaClick('community_whatsapp_join')}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Join WhatsApp Community
              </a>
            </div>
          </div>

          <div className="community-card" data-reveal>
            <span className="eyebrow">13.3 • Social Media Channels</span>
            <h2 className="section-title">Follow our official channels</h2>
            <p className="prose muted-on-light">
              Stay connected across Instagram, LinkedIn, and YouTube for short breakdowns, tool
              walkthroughs, and session highlights.
            </p>

            <div className="social-channel-list">
              {siteConfig.communityLinks.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-channel-row"
                >
                  <div>
                    <strong>{soc.label}</strong>
                    <span className="muted-on-light" style={{ display: 'block', fontSize: '0.85rem' }}>
                      {soc.handle}
                    </span>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13.4 Future Community Updates */}
      <section className="section section--cream">
        <div className="container">
          <div data-reveal style={{ marginBottom: '2rem' }}>
            <span className="eyebrow">13.4 • Community Roadmap</span>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Growing spaces for student initiatives and events.
            </h2>
          </div>

          <div className="future-slots" data-stagger-group>
            {FUTURE_COMMUNITY_SLOTS.filter((s) => s.published).map((slot) => (
              <article key={slot.id} className="future-slot-card" data-stagger-item>
                <span className="meta-tag" style={{ color: 'var(--color-accent)', borderColor: 'var(--color-accent)' }}>
                  <Sparkles size={12} aria-hidden="true" /> {slot.status}
                </span>
                <h3>{slot.title}</h3>
                <p className="muted-on-light">{slot.description}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '2.25rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem' }} data-reveal>
            <Link to="/workshops" className="btn btn--primary btn--sm">
              <Calendar size={15} aria-hidden="true" /> Upcoming Workshops
            </Link>
            <Link to="/toolkit" className="text-link">
              Open Free FREAK Toolkit <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
