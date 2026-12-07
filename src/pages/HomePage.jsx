import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { homeContent } from '../data/homeContent';
import { getPublishedProgrammes } from '../data/programmes';
import { getUpcomingWorkshops } from '../data/workshops';
import { siteConfig, trackCtaClick } from '../data/siteConfig';
import { useAuth } from '../context/AuthContext';
import { useSectionMotion } from '../utils/useEditorialMotion';
import { ToolkitGrid } from '../components/ToolkitGrid';
import { MentorsSection } from '../components/MentorsSection';
import { ScrollJourneyPath, JOURNEY_STAGES } from '../components/ScrollJourneyPath';
import { JourneyMilestone } from '../components/JourneyMilestone';
import './HomePage.css';

export function HomePage() {
  const pageRef = useRef(null);
  const { user, openAuthModal } = useAuth();
  useSectionMotion(pageRef, { hero: true });

  const featuredProgrammes = getPublishedProgrammes().filter((p) => p.featuredOnHome);
  const upcomingWorkshops = getUpcomingWorkshops();
  const { hero, whyFreakSchool, howWeTeach, communityPreview, finalAction } = homeContent;

  return (
    <div ref={pageRef} className="home-page home-journey-root">
      {/* 4.2 HERO / FIRST SCREEN — Milestone 01: Beginner */}
      <section className="hero section--base">
        <div className="container hero__container">
          <div className="hero__meta-bar" data-hero-reveal>
            <span className="eyebrow">{hero.eyebrow}</span>
            <span className="hero__meta-tag">Practical Industry Skills • Beyond Classrooms</span>
          </div>

          <div className="milestone-row">
            <JourneyMilestone
              id="01"
              stage={JOURNEY_STAGES[0].stage}
              detail={JOURNEY_STAGES[0].detail}
              align="left"
            />
          </div>

          <div className="hero__grid">
            <div className="hero__copy">
              <h1 className="hero__title" data-hero-reveal>
                <span>{hero.headlineTop}</span>
                <span className="editorial-italic hero__title-italic"> {hero.headlineItalic}</span>
                <br />
                <span>{hero.headlineBottom}</span>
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
                  {hero.primaryCta.label} <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link
                  to={hero.secondaryCta.to}
                  className="btn btn--outline-light"
                  onClick={() => trackCtaClick('hero_secondary_toolkit')}
                >
                  {hero.secondaryCta.label} <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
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

      <ScrollJourneyPath />

      {/* 4.3 WHY FREAK SCHOOL? — Milestone 02: Learning */}
      <section className="section section--cream why-section">
        <div className="container">
          <div className="milestone-row milestone-row--right">
            <JourneyMilestone
              id="02"
              stage={JOURNEY_STAGES[1].stage}
              detail={JOURNEY_STAGES[1].detail}
              align="right"
            />
          </div>

          <div className="why-section__split">
            <div className="why-section__lead" data-reveal>
              <span className="eyebrow">{whyFreakSchool.eyebrow}</span>
              <h2 className="display-title why-section__title">{whyFreakSchool.title}</h2>
              <p className="lead-copy muted-on-cream">{whyFreakSchool.lead}</p>
              <Link
                to="/about"
                className="btn btn--primary"
                onClick={() => trackCtaClick('home_why_about_click')}
              >
                {whyFreakSchool.aboutLinkLabel} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="why-section__pillars" data-stagger-group>
              {whyFreakSchool.pillars.map((pillar) => (
                <article key={pillar.index} className="why-pillar" data-stagger-item>
                  <span className="why-pillar__num">{pillar.index}</span>
                  <div>
                    <h3 className="why-pillar__title">{pillar.title}</h3>
                    <p className="muted-on-cream">{pillar.body}</p>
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
                <span className="muted-on-cream">{row.conventional}</span>
                <span className="comparison-strip__freak">{row.freak}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.4 EXPLORE OUR PROGRAMMES */}
      <section className="section section--base programmes-preview">
        <div className="container">
          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">02 / Explore Our Programmes</span>
              <h2 className="section-title">Structured programmes built around real deliverables.</h2>
            </div>
            <Link to="/programmes" className="btn btn--outline-light">
              View All Programmes <ArrowUpRight size={16} aria-hidden="true" />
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
                  <span className="prog-band__code">{prog.code}</span>
                  <span className="prog-band__category">{prog.category}</span>
                  <span className="prog-band__big-num">0{index + 1}</span>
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
                    className={`btn ${prog.visualTheme === 'ivory' ? 'btn--primary' : 'btn--cream'}`}
                    onClick={() => trackCtaClick('home_explore_programme', { slug: prog.slug })}
                  >
                    Explore Programme <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 HOW WE TEACH — Milestone 03: Building */}
      <section className="section section--deep teach-section">
        <div className="container">
          <div className="milestone-row">
            <JourneyMilestone
              id="03"
              stage={JOURNEY_STAGES[2].stage}
              detail={JOURNEY_STAGES[2].detail}
              align="left"
            />
          </div>

          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">{howWeTeach.eyebrow}</span>
              <h2 className="section-title">{howWeTeach.title}</h2>
              <p className="lead-copy muted-on-dark" style={{ marginTop: '0.85rem' }}>
                {howWeTeach.lead}
              </p>
            </div>
            <div className="teach-section__links">
              <Link to="/about" className="btn btn--outline-light btn--sm">
                Learning Philosophy
              </Link>
              <Link to="/programmes" className="btn btn--primary btn--sm">
                See Programmes
              </Link>
            </div>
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

      {/* 4.6 FREAK TOOLKIT PREVIEW — Milestone 04: Industry Ready */}
      <section className="section section--base toolkit-preview">
        <div className="container">
          <div className="milestone-row milestone-row--right">
            <JourneyMilestone
              id="04"
              stage={JOURNEY_STAGES[3].stage}
              detail={JOURNEY_STAGES[3].detail}
              align="right"
            />
          </div>

          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">04 / FREAK Toolkit</span>
              <h2 className="section-title">
                Six practical learning tools. <span className="editorial-italic">100% free.</span>
              </h2>
              <p className="lead-copy muted-on-dark" style={{ marginTop: '0.85rem' }}>
                Browse the entire toolkit freely right here. When you are ready to launch any tool,
                a quick free sign-up or log-in unlocks every tool and saves your progress.
              </p>
            </div>
            <Link to="/toolkit" className="btn btn--outline-light">
              Visit Toolkit Directory <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <ToolkitGrid />
        </div>
      </section>

      {/* 4.7 MEET OUR MENTORS */}
      <MentorsSection
        eyebrow="05 / Meet Our Mentors"
        title="Guided by practitioners who work on real business problems."
        variant="base"
      />

      {/* 4.8 UPCOMING WORKSHOPS — Milestone 05: First Placement */}
      <section className="section section--cream workshops-preview">
        <div className="container">
          <div className="milestone-row">
            <JourneyMilestone
              id="05"
              stage={JOURNEY_STAGES[4].stage}
              detail={JOURNEY_STAGES[4].detail}
              align="left"
            />
          </div>

          <div className="section-head" data-reveal>
            <div>
              <span className="eyebrow">06 / Upcoming Workshops</span>
              <h2 className="section-title">Short, intense hands-on sessions.</h2>
            </div>
            <Link to="/workshops" className="btn btn--outline-cream">
              All Upcoming Workshops <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="workshop-rows" data-stagger-group>
            {upcomingWorkshops.map((ws, idx) => (
              <article key={ws.id} className="workshop-row" data-stagger-item>
                <span className="workshop-row__num">W0{idx + 1}</span>

                <div className="workshop-row__main">
                  <h3 className="workshop-row__title">{ws.title}</h3>
                  <p className="muted-on-cream prose">{ws.shortDescription}</p>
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
                  <Link
                    to={`/workshops/${ws.slug}`}
                    className="btn btn--outline-cream btn--sm"
                  >
                    View Workshop
                  </Link>
                  <Link
                    to={`/enquiry?workshop=${encodeURIComponent(ws.title)}`}
                    className="btn btn--primary btn--sm"
                  >
                    Register / Enquire
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4.9 JOIN FREAK COMMUNITY */}
      <section className="section section--base community-band">
        <div className="container community-band__grid">
          <div data-reveal>
            <span className="eyebrow">{communityPreview.eyebrow}</span>
            <h2 className="display-title" style={{ marginTop: '0.85rem' }}>
              {communityPreview.title}
            </h2>
            <p className="lead-copy muted-on-dark" style={{ marginTop: '1rem' }}>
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
                className="btn btn--primary"
                onClick={() => trackCtaClick('home_whatsapp_community')}
              >
                <MessageCircle size={17} aria-hidden="true" />
                Join WhatsApp Community
              </a>
              <Link to="/community" className="btn btn--outline-light">
                Explore Community Page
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

      {/* 4.10 FINAL ACTION SECTION — Milestone 06: Career Growth Finale */}
      <section className="section section--deep final-cta">
        <div className="container">
          <div className="milestone-row milestone-row--right">
            <JourneyMilestone
              id="06"
              stage={JOURNEY_STAGES[5].stage}
              detail={JOURNEY_STAGES[5].detail}
              align="right"
            />
          </div>

          <div className="final-cta__layout" data-reveal>
            <div className="final-cta__inner">
              <span className="eyebrow">{finalAction.eyebrow}</span>
              <h2 className="display-title final-cta__title">{finalAction.title}</h2>
              <p className="lead-copy muted-on-dark">{finalAction.description}</p>

              <div className="final-cta__buttons">
                <Link
                  to="/programmes"
                  className="btn btn--cream"
                  onClick={() => trackCtaClick('final_cta_programmes')}
                >
                  Explore Programmes <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/toolkit"
                  className="btn btn--primary"
                  onClick={() => trackCtaClick('final_cta_toolkit')}
                >
                  Open FREAK Toolkit <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                {!user && (
                  <button
                    type="button"
                    className="btn btn--outline-light"
                    onClick={() => {
                      trackCtaClick('final_cta_signup');
                      openAuthModal({ mode: 'signup', reason: 'final_cta' });
                    }}
                  >
                    Sign Up Free
                  </button>
                )}
                <Link
                  to="/enquiry"
                  className="btn btn--outline-light"
                  onClick={() => trackCtaClick('final_cta_enquiry')}
                >
                  Submit an Enquiry
                </Link>
              </div>
            </div>

            {/* Visual Career Progression Arc (Beginner -> Working Professional -> Career Growth) */}
            <div className="career-arc-panel" aria-label="Learning to Career Growth progression">
              <div className="career-arc-panel__head">
                <span className="eyebrow">The Complete Arc</span>
                <span className="meta-tag">Beginner → Career Growth</span>
              </div>
              <ol className="career-arc-steps">
                {JOURNEY_STAGES.map((st) => (
                  <li key={st.id} className="career-arc-step">
                    <span className="career-arc-step__num">{st.id}</span>
                    <div>
                      <strong>{st.stage}</strong>
                      <p className="muted-on-dark">{st.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
