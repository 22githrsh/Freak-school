import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import {
  aiPlaygroundTemplates,
  careerCompassTracks,
  productPlaygroundScenarios,
  skillQuizQuestions,
  toolkitTools,
} from '../data/toolkit';
import { useAuth } from '../context/AuthContext';
import { BrandBuilderV1 } from '../components/BrandBuilderV1';
import '../components/BrandBuilderV1.css';

function InteractiveToolStub({ toolId }) {
  const { getToolState, saveToolProgress } = useAuth();
  const saved = getToolState(toolId) || {};

  const [selectedTrack, setSelectedTrack] = useState(saved.selectedTrack || careerCompassTracks[0].id);
  const [scenarioChoices, setScenarioChoices] = useState(saved.scenarioChoices || {});
  const [resumeText, setResumeText] = useState(saved.resumeText || '');
  const [quizAnswers, setQuizAnswers] = useState(saved.quizAnswers || {});
  const [aiNotes, setAiNotes] = useState(saved.aiNotes || '');

  useEffect(() => {
    saveToolProgress(
      toolId,
      { selectedTrack, scenarioChoices, resumeText, quizAnswers, aiNotes },
      { route: `/toolkit/${toolId}` },
    );
  }, [toolId, selectedTrack, scenarioChoices, resumeText, quizAnswers, aiNotes, saveToolProgress]);

  if (toolId === 'career-compass') {
    const active = careerCompassTracks.find((t) => t.id === selectedTrack) || careerCompassTracks[0];
    return (
      <div className="bb-shell">
        <div className="bb-header">
          <span className="eyebrow">V1 Career Exploration</span>
          <h2 className="section-title">Explore career directions & skill foundations</h2>
        </div>
        <div className="bb-challenge-tabs">
          {careerCompassTracks.map((tr) => (
            <button
              key={tr.id}
              type="button"
              className={`prog-filter-pill ${selectedTrack === tr.id ? 'prog-filter-pill--active' : ''}`}
              onClick={() => {
                setSelectedTrack(tr.id);
                saveToolProgress(toolId, { selectedTrack: tr.id }, { completedLabel: `Career Compass • ${tr.title}` });
              }}
            >
              {tr.title}
            </button>
          ))}
        </div>
        <div className="bb-block">
          <h3>{active.title}</h3>
          <p className="muted-on-dark">{active.fitFor}</p>
          <strong>Relevant foundational skills:</strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {active.coreSkills.map((s) => (
              <span key={s} className="meta-tag">
                {s}
              </span>
            ))}
          </div>
          <p className="bb-takeaway">
            <strong>Suggested next activity:</strong> {active.starterAction}
          </p>
        </div>
      </div>
    );
  }

  if (toolId === 'product-playground') {
    return (
      <div className="bb-shell">
        <div className="bb-header">
          <span className="eyebrow">V1 Product Thinking Lab</span>
          <h2 className="section-title">Choose the strongest V1 product lever</h2>
        </div>
        <div className="bb-stage-grid">
          {productPlaygroundScenarios.map((sc) => {
            const picked = scenarioChoices[sc.id];
            const pickedObj = sc.options.find((o) => o.id === picked);
            return (
              <div key={sc.id} className="bb-block">
                <h3>{sc.title}</h3>
                <p className="muted-on-dark">{sc.problem}</p>
                <div className="bb-quiz-options">
                  {sc.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`bb-quiz-opt ${picked === opt.id ? 'bb-quiz-opt--correct' : ''}`}
                      onClick={() => {
                        const next = { ...scenarioChoices, [sc.id]: opt.id };
                        setScenarioChoices(next);
                        saveToolProgress(toolId, { scenarioChoices: next }, { completedLabel: `Product Lab • ${sc.title}` });
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {pickedObj && (
                  <p className="bb-quiz-feedback bb-quiz-feedback--ok">{pickedObj.impact}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (toolId === 'ats-check') {
    const wordCount = resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0;
    const hasNumbers = /\d+/.test(resumeText);
    const hasActionVerbs = /(built|led|designed|analysed|analyzed|launched|created|improved|managed)/i.test(resumeText);

    return (
      <div className="bb-shell">
        <div className="bb-header">
          <span className="eyebrow">V1 Resume & ATS Hygiene Check</span>
          <h2 className="section-title">Paste resume bullets for instant structure checks</h2>
        </div>
        <div className="bb-stage-grid">
          <div className="bb-block">
            <div className="field">
              <label htmlFor="ats-input">Paste your resume text or 3–5 bullet points</label>
              <textarea
                id="ats-input"
                rows={7}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Example: Led a 4-member student team to redesign campus onboarding flow..."
              />
            </div>
          </div>
          <div className="bb-block">
            <span className="bb-block__label">Diagnostic Checklist (Saved Automatically)</span>
            <p>Word count: <strong>{wordCount}</strong></p>
            <p>
              <CheckCircle2 size={15} style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
              Action-led phrasing detected: <strong>{hasActionVerbs ? 'Yes' : 'Add clear action verbs'}</strong>
            </p>
            <p>
              <CheckCircle2 size={15} style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
              Concrete scope or numbers present: <strong>{hasNumbers ? 'Yes' : 'Consider adding measurable context where accurate'}</strong>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (toolId === 'ai-playground') {
    return (
      <div className="bb-shell">
        <div className="bb-header">
          <span className="eyebrow">V1 Applied AI Workflows</span>
          <h2 className="section-title">Compare weak prompts vs structured workflows</h2>
        </div>
        <div className="bb-stage-grid">
          {aiPlaygroundTemplates.map((tpl) => (
            <div key={tpl.id} className="bb-block">
              <h3>{tpl.title}</h3>
              <p className="muted-on-dark">
                <strong>Weak prompt:</strong> “{tpl.weakPrompt}”
              </p>
              <div className="bb-challenge-brief">
                <strong>Structured Template</strong>
                <p>{tpl.strongTemplate}</p>
              </div>
              <p className="bb-takeaway">{tpl.whyItWorks}</p>
            </div>
          ))}
        </div>
        <div className="bb-block">
          <div className="field">
            <label htmlFor="ai-notes">Draft your own structured prompt (saved automatically)</label>
            <textarea
              id="ai-notes"
              rows={4}
              value={aiNotes}
              onChange={(e) => setAiNotes(e.target.value)}
              placeholder="Write a prompt with Role + Context + Output Structure + Verification rule..."
            />
          </div>
        </div>
      </div>
    );
  }

  // Default: skill-quiz
  return (
    <div className="bb-shell">
      <div className="bb-header">
        <span className="eyebrow">V1 Knowledge Assessment</span>
        <h2 className="section-title">FREAK Skill Quiz: Business, Product & Problem-Solving</h2>
      </div>
      <div className="bb-col">
        {skillQuizQuestions.map((q) => {
          const picked = quizAnswers[q.id];
          const pickedObj = q.options.find((o) => o.id === picked);
          return (
            <div key={q.id} className="bb-block">
              <span className="bb-block__label">{q.domain}</span>
              <h3>{q.question}</h3>
              <div className="bb-quiz-options">
                {q.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`bb-quiz-opt ${picked === opt.id ? (opt.correct ? 'bb-quiz-opt--correct' : 'bb-quiz-opt--wrong') : ''}`}
                    onClick={() => {
                      const next = { ...quizAnswers, [q.id]: opt.id };
                      setQuizAnswers(next);
                      saveToolProgress(toolId, { quizAnswers: next }, { completedLabel: `Skill Quiz • ${q.domain}` });
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {pickedObj && (
                <p className={`bb-quiz-feedback ${pickedObj.correct ? 'bb-quiz-feedback--ok' : 'bb-quiz-feedback--try'}`}>
                  {pickedObj.note}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ToolkitWorkspacePage() {
  const { toolId } = useParams();
  const { user, openAuthModal } = useAuth();

  const tool = toolkitTools.find((t) => t.id === toolId);

  if (!tool) {
    return (
      <section className="section section--base">
        <div className="container">
          <h1 className="display-title">Tool not found.</h1>
          <p className="lead-copy muted-on-dark" style={{ marginTop: '1rem' }}>
            Returning safely to the FREAK Toolkit directory without losing saved progress.
          </p>
          <Link to="/toolkit" className="btn btn--cream" style={{ marginTop: '1.5rem' }}>
            Back to FREAK Toolkit
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="section section--base" style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4rem)', borderBottom: '1px solid var(--border-card)' }}>
        <div className="container">
          <Link to="/toolkit" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" /> Back to FREAK Toolkit
          </Link>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.75rem' }}>
            <span className="meta-tag">{tool.tag}</span>
            <span className="meta-tag">{tool.statusLabel}</span>
            <span className="meta-tag">100% Free</span>
          </div>
          <h1 className="display-title">{tool.name}</h1>
          <p className="lead-copy muted-on-dark" style={{ marginTop: '0.85rem' }}>
            {tool.purpose}
          </p>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container">
          {!user ? (
            <div
              style={{
                maxWidth: '640px',
                padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                border: '1.5px solid var(--border-card)',
              }}
            >
              <span className="meta-tag" style={{ color: 'var(--color-cream)', borderColor: 'var(--color-accent)', marginBottom: '0.85rem' }}>
                <Lock size={13} aria-hidden="true" /> Free Sign-Up Required
              </span>
              <h2 className="section-title">Sign up or log in to open {tool.name}</h2>
              <p className="muted-on-dark prose" style={{ marginTop: '0.85rem' }}>
                All FREAK Toolkit tools are free. Creating one account lets you use every tool and
                saves your progress automatically whenever you return.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() =>
                    openAuthModal({ mode: 'signup', redirectToolId: tool.id, reason: 'workspace_gate' })
                  }
                >
                  Sign Up Free & Open Tool
                </button>
                <button
                  type="button"
                  className="btn btn--outline-light"
                  onClick={() =>
                    openAuthModal({ mode: 'login', redirectToolId: tool.id, reason: 'workspace_gate' })
                  }
                >
                  Log In
                </button>
              </div>
            </div>
          ) : tool.id === 'brand-builder' ? (
            <BrandBuilderV1 />
          ) : (
            <InteractiveToolStub toolId={tool.id} />
          )}
        </div>
      </section>
    </div>
  );
}
