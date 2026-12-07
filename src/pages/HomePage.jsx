import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { homeContent } from '../data/homeContent';
import { getPublishedProgrammes } from '../data/programmes';
import { getUpcomingWorkshops } from '../data/workshops';
import { siteConfig, trackCtaClick } from '../data/siteConfig';
import { useSectionMotion } from '../utils/useEditorialMotion';
import { ToolkitGrid } from '../components/ToolkitGrid';
import { MentorsSection } from '../components/MentorsSection';
import { ScrollJourneyPath } from '../components/ScrollJourneyPath';
import { CursorGuide } from '../components/CursorGuide';
import './HomePage.css';

function ProgrammeGraphic({ theme, code }) {
  if (code === 'PRG-01') {
    return (
      <svg viewBox="0 0 120 72" fill="none" className="prog-band__svg" aria-hidden="true">
        <circle cx="38" cy="36" r="24" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
        <circle cx="64" cy="36" r="24" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
        <circle cx="51" cy="36" r="5" fill="#0060FF" />
      </svg>
    );
  }
  if (code === 'PRG-02') {
    return (
      <svg viewBox="0 0 120 72" fill="none" className="prog-band__svg" aria-hidden="true">
        <rect x="14" y="14" width="38" height="44" rx="5" stroke="currentColor" strokeWidth="1.5" opacity="0.55" />
        <rect x="66" y="14" width="40" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" opacity="0.85" />
        <path d="M52 36 H66" stroke="#0060FF" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 72" fill="none" className="prog-band__svg" aria-hidden="true">
      <path d="M16 54 L44 30 L68 42 L104 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="104" cy="16" r="5" fill={theme === 'blue' ? '#FFFFFF' : '#0060FF'} />
    </svg>
  );
}

export function HomePage() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  useSectionMotion(pageRef, { hero: true });

  const featuredProgrammes = getPublishedProgrammes().filter((p) => p.featuredOnHome);
  const upcomingWorkshops = getUpcomingWorkshops();
  const { hero, whyFreakSchool, howWeTeach, communityPreview, finalAction } = homeContent;

  return (
    <div ref={pageRef} className="home-page">
      {/* 4.2 HERO / FIRST SCREEN — Warm Cream Editorial Canvas + Collaborative Hover Cursor */}
      <section ref={heroRef} className="hero section--cream">
        <CursorGuide containerRef={heroRef} />

        <div className="container hero__container">
          <div className="hero__meta-bar" data-hero-reveal>
            <span className="eyebrow">{hero.eyebrow}</span>
            <div className="hero__audience-pills" aria-label="Primary audiences">
              {hero.audiences.map((aud) => (
                <span key={aud} className="hero__audience-pill">
                  {aud}
                </span>
              ))}
            </div>
          </div>

          <div className="hero__center">
            <h1 className="hero__title" data-hero-reveal>
              <span
                className="hero__cursor-word"
                tabIndex={0}
                data-cursor-target="skills"
                data-cursor-label="Core Skills"
              >
                Skills
              </span>{' '}
              <span>they forgot</span>
              <br />
              <span
                className="editorial-italic hero__title-italic hero__cursor-word"
                tabIndex={0}
                data-cursor-target="teach"
                data-cursor-label="Applied Learning"
              >
                {hero.headlineItalic}
              </span>{' '}
              <span>in the</span>{' '}
              <span
                className="hero__cursor-word"
                tabIndex={0}
                data-cursor-target="classroom"
                data-cursor-label="Beyond Theory"
              >
                {hero.headlineBottom}
              </span>
            </h1>

            <p className="hero__desc" data-hero-reveal>
              {hero.description}
            </p>

            <div className="hero__ctas" data-hero-reveal>
              <Link
                to={hero.primaryCta.to}
                className="btn btn--primary"
                onClick={() => trackCtaClick('hero_primary_programmes')}
              >
                {hero.primaryCta.label} <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to={hero.secondaryCta.to}
                className="btn btn--outline-cream"
                onClick={() => trackCtaClick('hero_secondary_toolkit')}
              >
                {hero.secondaryCta.label} <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="hero__marquee" aria-hidden="true">
          <div className="hero__marquee-track">
            {[...hero.marqueeItems, ...hero.marqueeItems].map((item, idx) => (
              <span key={`${item}-${idx}`} className="hero__marquee-item">
                {item} <span className="hero__marquee-dot">◆</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll-Driven Career Growth Storytelling Section */}
      <ScrollJourneyPath />

      {/* 4.3 WHY FREAK SCHOOL? — Clean White Editorial Section */}
      <section className="section section--white why-section">
        <div className="container">
          <div className="why-section__split">
            <div className="why-section__lead" data-reveal>
              <span className="eyebrow">{whyFreakSchool.eyebrow}</span>
              <h2 className="display-title why-section__title">{whyFreakSchool.title}</h2>
              <p className="lead-copy muted-on-light">{whyFreakSchool.lead}</p>
              <Link
                to="/about"
                className="text-link"
                onClick={() => trackCtaClick('home_why_about_click')}
              >
                {whyFreakSchool.aboutLinkLabel} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="why-section__pillars" data-stagger-group>
              {whyFreakSchool.pillars.map((pillar) => (
                <article key={pillar.index} className="why-pillar" data-stagger-item>
                  <span className="why-pillar__num">{pillar.index}</span>
                  <div>
                    <h3 className="why-pillar__title">{pillar.title}</h3>
                    <p className="muted-on-light">{pillar.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="comparison-strip" data-reveal>
            <div className="comparison-strip__header">
              <span>Area</span>
              <span>Conventional Classroom</span>
              <span>FREAK SCHOOL Approach</span>
            </div>
            {whyFreakSchool.comparison.map((row) => (
              <div key={row.dimension} className="comparison-strip__row">
                <strong className="comparison-strip__dim">{row.dimension}</strong>
                <span className="muted-on-light">{row.conventional}</span>
                <span className="comparison-strip__freak">{row.freak}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.4 EXPLORE OUR PROGRAMMES — Warm Cream Canvas with Varied Cards */}
      <section className="section section--cream programmes-preview">
        <div className="container">
          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">02 / Explore Our Programmes</span>
              <h2 className="section-title">Structured programmes built around real deliverables.</h2>
            </div>
            <Link to="/programmes" className="text-link">
              View All Programmes <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="prog-showcase" data-stagger-group>
            {featuredProgrammes.map((prog, index) => (
              <article
                key={prog.id}
                className={`prog-band prog-band--${prog.visualTheme}`}
                data-stagger-item
              >
                <div className="prog-band__visual">
                  <div className="prog-band__top-meta">
                    <span className="prog-band__code">{prog.code}</span>
                    <span className="prog-band__big-num">0{index + 1}</span>
                  </div>
                  <ProgrammeGraphic theme={prog.visualTheme} code={prog.code} />
                  <span className="prog-band__category">{prog.category}</span>
                </div>

                <div className="prog-band__content">
                  <h3 className="prog-band__title">{prog.name}</h3>
                  <p className="prog-band__desc">{prog.shortDescription}</p>

                  <div className="prog-band__meta">
                    {prog.audienceConfirmed && (
                      <span className="meta-tag">{prog.audienceSummary}</span>
                    )}
                    {prog.formatConfirmed && <span className="meta-tag">{prog.format}</span>}
                    {prog.durationConfirmed && <span className="meta-tag">{prog.durationLabel}</span>}
                  </div>
                </div>

                <div className="prog-band__action">
                  <Link
                    to={`/programmes/${prog.slug}`}
                    className={`btn btn--sm ${prog.visualTheme === 'ivory' ? 'btn--primary' : 'btn--cream'}`}
                    onClick={() => trackCtaClick('home_explore_programme', { slug: prog.slug })}
                  >
                    Explore Programme <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 HOW WE TEACH — Deep Royal Blue Contrast Section */}
      <section className="section section--base teach-section">
        <div className="container">
          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">{howWeTeach.eyebrow}</span>
              <h2 className="section-title">{howWeTeach.title}</h2>
              <p className="lead-copy muted-on-dark" style={{ marginTop: '0.85rem' }}>
                {howWeTeach.lead}
              </p>
            </div>
            <Link to="/about" className="text-link" style={{ color: 'var(--color-cream)' }}>
              Our Learning Philosophy <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="teach-list" data-stagger-group>
            {howWeTeach.pillars.map((item) => (
              <div key={item.number} className="teach-row" data-stagger-item>
                <span className="teach-row__num">{item.number}</span>
                <h3 className="teach-row__title">{item.title}</h3>
                <p className="teach-row__desc muted-on-dark">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.6 FREAK TOOLKIT PREVIEW — Clean White Canvas */}
      <section className="section section--white toolkit-preview">
        <div className="container">
          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">04 / FREAK Toolkit</span>
              <h2 className="section-title">
                Six practical learning tools. <span className="editorial-italic">100% free.</span>
              </h2>
              <p className="lead-copy muted-on-light" style={{ marginTop: '0.75rem' }}>
                Browse the entire toolkit freely right here. When you are ready to launch any tool,
                a quick free sign-up or log-in unlocks every tool and saves your progress.
              </p>
            </div>
            <Link to="/toolkit" className="text-link">
              Toolkit Directory <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <ToolkitGrid />
        </div>
      </section>

      {/* 4.7 MEET OUR MENTORS — Warm Cream Canvas */}
      <MentorsSection
        eyebrow="05 / Meet Our Mentors"
        title="Guided by practitioners who work on real business problems."
        variant="cream"
      />

      {/* 4.8 UPCOMING WORKSHOPS — Clean White Canvas */}
      <section className="section section--white workshops-preview">
        <div className="container">
          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">06 / Upcoming Workshops</span>
              <h2 className="section-title">Short, intense hands-on sessions.</h2>
            </div>
            <Link to="/workshops" className="text-link">
              All Upcoming Workshops <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="workshop-rows" data-stagger-group>
            {upcomingWorkshops.map((ws, idx) => (
              <article key={ws.id} className="workshop-row" data-stagger-item>
                <span className="workshop-row__num">W0{idx + 1}</span>

                <div className="workshop-row__main">
                  <h3 className="workshop-row__title">{ws.title}</h3>
                  <p className="muted-on-light prose">{ws.shortDescription}</p>
                  <div className="workshop-row__meta">
                    <span>
                      <Calendar size={14} aria-hidden="true" /> {ws.dateTimeLabel}
                    </span>
                    <span>
                      <MapPin size={14} aria-hidden="true" /> {ws.format}
                    </span>
                  </div>
                </div>

                <div className="workshop-row__actions">
                  <Link to={`/workshops/${ws.slug}`} className="text-link">
                    Details
                  </Link>
                  <Link
                    to={`/enquiry?workshop=${encodeURIComponent(`Workshop: ${ws.title}`)}&type=${encodeURIComponent('Workshop Registration')}`}
                    className="btn btn--primary btn--sm"
                  >
                    Register
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4.9 JOIN FREAK COMMUNITY — Gradient Royal-to-Electric Blue Accent Section */}
      <section className="section section--accent community-band">
        <div className="container community-band__grid">
          <div data-reveal>
            <span className="eyebrow">{communityPreview.eyebrow}</span>
            <h2 className="display-title" style={{ marginTop: '0.85rem' }}>
              {communityPreview.title}
            </h2>
            <p className="lead-copy" style={{ marginTop: '1rem', opacity: 0.92 }}>
              {communityPreview.description}
            </p>
          </div>

          <div className="community-band__panel" data-reveal>
            <ul className="community-band__list">
              {communityPreview.highlights.map((h) => (
                <li key={h}>
                  <Sparkles size={16} aria-hidden="true" /> <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="community-band__actions">
              <a
                href={siteConfig.communityLinks.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--cream btn--sm"
                onClick={() => trackCtaClick('home_whatsapp_community')}
              >
                <MessageCircle size={15} aria-hidden="true" />
                Join WhatsApp Community
              </a>
              <Link to="/community" className="text-link" style={{ color: 'var(--color-cream)' }}>
                Explore Community <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="community-band__socials">
              {siteConfig.communityLinks.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="community-social-link"
                >
                  {soc.label} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4.10 FINAL ACTION SECTION — Warm Cream Canvas, Clean 2-Button Focus */}
      <section className="section section--cream final-cta">
        <div className="container final-cta__inner" data-reveal>
          <span className="eyebrow">{finalAction.eyebrow}</span>
          <h2 className="display-title final-cta__title">{finalAction.title}</h2>
          <p className="lead-copy muted-on-light">{finalAction.description}</p>

          <div className="final-cta__buttons">
            <Link
              to="/programmes"
              className="btn btn--primary"
              onClick={() => trackCtaClick('final_cta_programmes')}
            >
              Explore Programmes <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/enquiry"
              className="btn btn--outline-cream"
              onClick={() => trackCtaClick('final_cta_enquiry')}
            >
              Submit an Enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
