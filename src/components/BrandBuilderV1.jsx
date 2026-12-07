import { useEffect, useState } from 'react';
import { CheckCircle2, BookOpen, HelpCircle, Briefcase, PenTool, RotateCcw } from 'lucide-react';
import { brandBuilderData } from '../data/toolkit';
import { useAuth } from '../context/AuthContext';
import './BrandBuilderV1.css';

const SNAPSHOT_LABELS = {
  targetPerson: 'Primary Customer',
  coreTension: 'Core Tension',
  valuePromise: 'Core Promise',
  proofPoint: 'Concrete Proof Point',
  voiceTraits: 'Brand Voice Traits',
  heroHeadline: 'Homepage Headline Draft',
  launchAction: 'First 100 Customers Rollout',
};

const DEFAULT_STATE = {
  entryMode: null,
  selectedChallengeId: brandBuilderData.challenges[0].id,
  ownBrandName: '',
  ownBrandSummary: '',
  activeStageIndex: 0,
  quizAnswers: {},
  worksheet: {},
  completedStages: [],
};

/**
 * FREAK Brand Builder – Version 1 (Section 7).
 * Intentionally simple, guided, educational, and persistent:
 * - Two entry modes: "Build My Own Brand" & "Solve a Brand Challenge"
 * - Guided explanations, case studies, concept quizzes, and step-by-step brand worksheet
 */
export function BrandBuilderV1() {
  const { getToolState, saveToolProgress } = useAuth();
  const saved = getToolState('brand-builder');

  const [state, setState] = useState(() => ({
    ...DEFAULT_STATE,
    ...(saved || {}),
  }));
  const [savedToast, setSavedToast] = useState('');

  useEffect(() => {
    saveToolProgress('brand-builder', state, {
      route: '/toolkit/brand-builder',
    });
  }, [state, saveToolProgress]);

  const activeStage = brandBuilderData.stages[state.activeStageIndex] || brandBuilderData.stages[0];
  const selectedChallenge = brandBuilderData.challenges.find(
    (c) => c.id === state.selectedChallengeId,
  );

  const handleQuizSelect = (stageId, optionId) => {
    setState((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [stageId]: optionId,
      },
    }));
  };

  const handleWorksheetChange = (promptId, value) => {
    setState((prev) => ({
      ...prev,
      worksheet: {
        ...prev.worksheet,
        [promptId]: value,
      },
    }));
  };

  const handleCompleteStage = () => {
    const nextCompleted = state.completedStages.includes(activeStage.id)
      ? state.completedStages
      : [...state.completedStages, activeStage.id];

    const nextIndex =
      state.activeStageIndex < brandBuilderData.stages.length - 1
        ? state.activeStageIndex + 1
        : state.activeStageIndex;

    const updated = {
      ...state,
      completedStages: nextCompleted,
      activeStageIndex: nextIndex,
    };

    setState(updated);
    saveToolProgress('brand-builder', updated, {
      route: '/toolkit/brand-builder',
      completedLabel: `Brand Builder • Stage ${activeStage.stepNumber}`,
    });
    setSavedToast(`Stage ${activeStage.stepNumber} saved to your profile.`);
    setTimeout(() => setSavedToast(''), 2800);
  };

  // Step 1: Choose Entry Mode (7.1)
  if (!state.entryMode) {
    return (
      <div className="bb-shell">
        <div className="bb-header">
          <span className="eyebrow">Version 1 • Guided Learning Experience</span>
          <h2 className="section-title">Choose how you want to start</h2>
          <p className="muted-on-dark prose">
            Work through quizzes, real/fictional case studies, and step-by-step brand exercises
            using either your own business idea or a supplied brand challenge.
          </p>
        </div>

        <div className="bb-modes">
          {brandBuilderData.entryModes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              className="bb-mode-card"
              onClick={() => setState((prev) => ({ ...prev, entryMode: mode.id }))}
            >
              <span className="meta-tag" style={{ color: 'var(--color-cream)', borderColor: 'var(--color-accent)' }}>
                {mode.subtitle}
              </span>
              <h3>{mode.title}</h3>
              <p className="muted-on-dark">{mode.description}</p>
              <span className="btn btn--primary btn--sm" style={{ marginTop: 'auto' }}>
                Start {mode.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const chosenQuizOptionId = state.quizAnswers[activeStage.id];
  const chosenQuizOption = activeStage.quiz.options.find((o) => o.id === chosenQuizOptionId);

  return (
    <div className="bb-shell">
      {/* Top Bar: Active Mode & Switcher */}
      <div className="bb-topbar">
        <div>
          <span className="eyebrow">
            {state.entryMode === 'own-brand'
              ? 'Mode: Build My Own Brand'
              : 'Mode: Solve a Brand Challenge'}
          </span>
          <h2 className="bb-topbar__title">
            {state.entryMode === 'own-brand'
              ? state.ownBrandName || 'Your Brand Idea'
              : selectedChallenge?.name}
          </h2>
        </div>

        <button
          type="button"
          className="btn btn--outline-light btn--sm"
          onClick={() => setState((prev) => ({ ...prev, entryMode: null }))}
        >
          <RotateCcw size={14} aria-hidden="true" /> Change Mode
        </button>
      </div>

      {/* Mode Context Setup */}
      {state.entryMode === 'own-brand' ? (
        <div className="bb-context-box">
          <div className="auth-form__grid">
            <div className="field">
              <label htmlFor="bb-own-name">Your brand or project name</label>
              <input
                id="bb-own-name"
                type="text"
                value={state.ownBrandName}
                onChange={(e) => setState((prev) => ({ ...prev, ownBrandName: e.target.value }))}
                placeholder="e.g. CampusCycle / BrewNote"
              />
            </div>
            <div className="field">
              <label htmlFor="bb-own-summary">Short description of your idea</label>
              <input
                id="bb-own-summary"
                type="text"
                value={state.ownBrandSummary}
                onChange={(e) => setState((prev) => ({ ...prev, ownBrandSummary: e.target.value }))}
                placeholder="What are you building and for whom?"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="bb-context-box">
          <span className="bb-context-label">Select a Brand Challenge Case:</span>
          <div className="bb-challenge-tabs">
            {brandBuilderData.challenges.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className={`prog-filter-pill ${state.selectedChallengeId === ch.id ? 'prog-filter-pill--active' : ''}`}
                onClick={() => setState((prev) => ({ ...prev, selectedChallengeId: ch.id }))}
              >
                {ch.name.split(' (')[0]}
              </button>
            ))}
          </div>
          {selectedChallenge && (
            <div className="bb-challenge-brief">
              <strong>{selectedChallenge.category}</strong>
              <p>{selectedChallenge.brief}</p>
            </div>
          )}
        </div>
      )}

      {/* Stage Stepper */}
      <div className="bb-stepper" role="tablist" aria-label="Brand Builder stages">
        {brandBuilderData.stages.map((st, idx) => {
          const isDone = state.completedStages.includes(st.id);
          const isActive = idx === state.activeStageIndex;
          return (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`bb-step-btn ${isActive ? 'bb-step-btn--active' : ''} ${isDone ? 'bb-step-btn--done' : ''}`}
              onClick={() => setState((prev) => ({ ...prev, activeStageIndex: idx }))}
            >
              <span>Step {st.stepNumber}</span>
              <strong>{st.title}</strong>
              {isDone && <CheckCircle2 size={15} aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {/* Stage Workspace: 7.2 Required Learning Elements */}
      <div className="bb-stage-grid">
        {/* 1. Guided Explanation + 2. Case Study */}
        <div className="bb-col">
          <div className="bb-block">
            <span className="bb-block__label">
              <BookOpen size={15} aria-hidden="true" /> Guided Instruction
            </span>
            <h3>
              {activeStage.stepNumber}. {activeStage.title}
            </h3>
            <p className="prose">{activeStage.guidedInstruction}</p>
          </div>

          <div className="bb-block bb-block--case">
            <span className="bb-block__label">
              <Briefcase size={15} aria-hidden="true" /> Case Study Connection
            </span>
            <h4>{activeStage.caseStudy.title}</h4>
            <p className="muted-on-dark">{activeStage.caseStudy.scenario}</p>
            <p className="bb-takeaway">
              <strong>Takeaway:</strong> {activeStage.caseStudy.takeaway}
            </p>
          </div>

          {/* 3. Concept Quiz */}
          <div className="bb-block">
            <span className="bb-block__label">
              <HelpCircle size={15} aria-hidden="true" /> Quick Concept Quiz
            </span>
            <p style={{ fontWeight: 700 }}>{activeStage.quiz.question}</p>

            <div className="bb-quiz-options">
              {activeStage.quiz.options.map((opt) => {
                const selected = chosenQuizOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`bb-quiz-opt ${selected ? (opt.correct ? 'bb-quiz-opt--correct' : 'bb-quiz-opt--wrong') : ''}`}
                    onClick={() => handleQuizSelect(activeStage.id, opt.id)}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>

            {chosenQuizOption && (
              <p
                className={`bb-quiz-feedback ${chosenQuizOption.correct ? 'bb-quiz-feedback--ok' : 'bb-quiz-feedback--try'}`}
                role="status"
              >
                {chosenQuizOption.feedback}
              </p>
            )}
          </div>
        </div>

        {/* 4. Step-by-Step Brand Worksheet */}
        <div className="bb-col">
          <div className="bb-block bb-block--worksheet">
            <span className="bb-block__label">
              <PenTool size={15} aria-hidden="true" /> Step-by-Step Brand Work
            </span>
            <h3>Apply to your {state.entryMode === 'own-brand' ? 'idea' : 'challenge'}</h3>
            <p className="muted-on-dark" style={{ fontSize: '0.9rem' }}>
              Your notes save automatically to your account as you type.
            </p>

            <div className="bb-prompts">
              {activeStage.worksheetPrompts.map((prompt) => (
                <div key={prompt.id} className="field">
                  <label htmlFor={`ws-${prompt.id}`}>{prompt.label}</label>
                  <textarea
                    id={`ws-${prompt.id}`}
                    rows={4}
                    value={state.worksheet[prompt.id] || ''}
                    onChange={(e) => handleWorksheetChange(prompt.id, e.target.value)}
                    placeholder={prompt.placeholder}
                  />
                </div>
              ))}
            </div>

            <div className="bb-save-row">
              <button type="button" className="btn btn--primary" onClick={handleCompleteStage}>
                <CheckCircle2 size={16} aria-hidden="true" />
                {state.activeStageIndex < brandBuilderData.stages.length - 1
                  ? 'Save Progress & Next Step'
                  : 'Save & Mark Brand Brief Complete'}
              </button>
              {savedToast && (
                <span className="bb-saved-toast" role="status">
                  {savedToast}
                </span>
              )}
            </div>
          </div>

          {/* Saved Brief Snapshot */}
          <div className="bb-block">
            <span className="bb-block__label">Your Saved Brand Snapshot</span>
            <p className="muted-on-dark" style={{ fontSize: '0.88rem' }}>
              Completed stages: {state.completedStages.length} / {brandBuilderData.stages.length}
            </p>
            <div className="bb-snapshot-list">
              {Object.entries(state.worksheet)
                .filter(([, val]) => val && val.trim())
                .map(([key, val]) => (
                  <div key={key} className="bb-snapshot-item">
                    <strong>{SNAPSHOT_LABELS[key] || key}</strong>
                    <p>{val}</p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
