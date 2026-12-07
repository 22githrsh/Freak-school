import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, History, LockOpen } from 'lucide-react';
import { toolkitTools } from '../data/toolkit';
import { useAuth } from '../context/AuthContext';
import { useSectionMotion } from '../utils/useEditorialMotion';
import { ToolkitGrid } from '../components/ToolkitGrid';
import './ToolkitPage.css';

const ACCESS_FLOW = [
  'Visit Toolkit',
  'View Tools',
  'Select a Tool',
  'Sign Up / Log In',
  'Open Selected Tool',
];

export function ToolkitPage() {
  const pageRef = useRef(null);
  const { user, userProgress, openAuthModal } = useAuth();
  useSectionMotion(pageRef, { hero: true });

  const lastTool = userProgress?.lastActiveTool
    ? toolkitTools.find((t) => t.id === userProgress.lastActiveTool)
    : null;

  return (
    <div ref={pageRef}>
      {/* 6.1 Toolkit Introduction */}
      <section className="section section--base">
        <div className="container">
          <div className="toolkit-hero-meta" data-hero-reveal>
            <span className="eyebrow">6.1 • FREAK Toolkit</span>
            <span className="meta-tag">100% Free • Sign Up Required to Use Tools</span>
          </div>

          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '18ch' }} data-hero-reveal>
            Practical tools you can use today.
          </h1>
          <p className="lead-copy muted-on-dark" style={{ marginTop: '1.35rem' }} data-hero-reveal>
            Every tool in the FREAK Toolkit is completely free—built to help students explore
            career directions, practise product thinking, audit resumes, test AI workflows, assess
            skills, and build brands step by step. Browse freely below; sign up or log in with one
            unified account before launching any tool.
          </p>

          {!user && (
            <div style={{ marginTop: '1.85rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }} data-hero-reveal>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => openAuthModal({ mode: 'signup', reason: 'toolkit_page_cta' })}
              >
                <LockOpen size={16} aria-hidden="true" /> Create Free Account
              </button>
              <button
                type="button"
                className="btn btn--outline-light"
                onClick={() => openAuthModal({ mode: 'login', reason: 'toolkit_page_login' })}
              >
                Log In to Resume Progress
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 6.5 Returning User Resume & Saved Activity Banner */}
      {user && (
        <section className="section section--surface" style={{ paddingBlock: '2.25rem', borderBlock: '1px solid var(--border-strong)' }}>
          <div className="container toolkit-resume-bar">
            <div>
              <span className="eyebrow">Welcome back, {user.fullName}</span>
              <p className="muted-on-dark" style={{ marginTop: '0.4rem' }}>
                {lastTool
                  ? `Your last active tool: ${lastTool.name}. Your progress is saved automatically.`
                  : 'Your unified account is active across all 6 FREAK Toolkit tools.'}
              </p>
              {userProgress?.completedActivities?.length > 0 && (
                <div className="toolkit-saved-chips">
                  {userProgress.completedActivities.slice(0, 3).map((act, i) => (
                    <span key={`${act.toolId}-${i}`} className="toolkit-saved-chip">
                      <CheckCircle2 size={13} aria-hidden="true" /> {act.label}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {lastTool && (
              <Link
                to={userProgress.lastRoute || `/toolkit/${lastTool.id}`}
                className="btn btn--cream"
              >
                <History size={16} aria-hidden="true" /> Resume {lastTool.shortName}
              </Link>
            )}
          </div>
        </section>
      )}

      {/* 6.2 Tool Directory */}
      <section className="section section--deep">
        <div className="container">
          <div data-reveal style={{ marginBottom: '2.25rem' }}>
            <span className="eyebrow">6.2 • Tool Directory</span>
            <h2 className="section-title" style={{ marginTop: '0.7rem' }}>
              All six tools, unlocked with one free account.
            </h2>
          </div>

          <ToolkitGrid showPurpose />

          {/* 6.3 Access Flow */}
          <div className="access-flow-box" data-reveal>
            <span className="eyebrow">6.3 • How Toolkit Access Works</span>
            <div className="access-flow-steps">
              {ACCESS_FLOW.map((step, idx) => (
                <div key={step} className="access-flow-step">
                  <span className="access-flow-step__num">0{idx + 1}</span>
                  <span>{step}</span>
                  {idx < ACCESS_FLOW.length - 1 && (
                    <ArrowRight size={15} className="access-flow-step__arrow" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
