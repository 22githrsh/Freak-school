import { useEffect, useId, useRef, useState } from 'react';
import { X, LockOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toolkitTools } from '../data/toolkit';
import './AuthModal.css';

const EDUCATION_LEVELS = [
  'Undergraduate Management (BBA / BMS / B.Com)',
  'Postgraduate Management (MBA / PGDM)',
  'First-Year Engineering Student',
  'Engineering (Other Years)',
  'Working Professional',
  'Aspiring Entrepreneur',
  'Other Learner',
];

const INITIAL_SIGNUP = {
  fullName: '',
  email: '',
  mobile: '',
  college: '',
  educationLevel: '',
  course: '',
  city: '',
  marketingConsent: false,
};

export function AuthModal() {
  const { authModal, closeAuthModal, registerUser, loginUser } = useAuth();
  const dialogRef = useRef(null);
  const titleId = useId();

  const [tab, setTab] = useState(authModal.mode || 'signup');
  const [form, setForm] = useState(INITIAL_SIGNUP);
  const [errors, setErrors] = useState({});
  const [loginEmail, setLoginEmail] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    setTab(authModal.mode || 'signup');
    setErrors({});
    setLoginError('');
  }, [authModal.mode, authModal.open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (authModal.open && !dialog.open) {
      dialog.showModal();
    } else if (!authModal.open && dialog.open) {
      dialog.close();
    }
  }, [authModal.open]);

  const targetTool = authModal.redirectToolId
    ? toolkitTools.find((t) => t.id === authModal.redirectToolId)
    : null;

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      closeAuthModal();
    }
  };

  const validateSignup = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,16}$/.test(form.mobile.trim())) {
      nextErrors.mobile = 'Please enter a valid mobile number (8–16 digits).';
    }
    if (!form.college.trim()) nextErrors.college = 'Please enter your college, university, or organisation.';
    if (!form.educationLevel) nextErrors.educationLevel = 'Please select your current education level.';
    if (!form.course.trim()) nextErrors.course = 'Please enter your course or specialisation.';
    if (!form.city.trim()) nextErrors.city = 'Please enter your city.';
    return nextErrors;
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validateSignup();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    registerUser(form);
    setForm(INITIAL_SIGNUP);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail.trim())) {
      setLoginError('Please enter a valid registered email address.');
      return;
    }
    const res = loginUser(loginEmail);
    if (!res.ok) {
      setLoginError(res.error);
    } else {
      setLoginEmail('');
      setLoginError('');
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="auth-dialog"
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        closeAuthModal();
      }}
      onClick={handleBackdropClick}
    >
      <div className="auth-dialog__panel">
        <div className="auth-dialog__header">
          <div>
            <span className="meta-tag" style={{ color: 'var(--color-cream)', borderColor: 'var(--color-accent)', marginBottom: '0.6rem' }}>
              <LockOpen size={12} aria-hidden="true" /> 100% Free Account
            </span>
            <h2 id={titleId} className="auth-dialog__title">
              {targetTool ? `Unlock ${targetTool.name}` : 'Join FREAK SCHOOL'}
            </h2>
            <p className="auth-dialog__subtitle">
              {targetTool
                ? 'Every FREAK Toolkit tool is free. Sign up or log in once to access all tools and automatically save your progress.'
                : 'Create one free FREAK SCHOOL account to access the entire FREAK Toolkit and save your learning progress.'}
            </p>
          </div>
          <button
            type="button"
            className="auth-dialog__close"
            onClick={closeAuthModal}
            aria-label="Close sign-up dialog"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="auth-dialog__tabs" role="tablist" aria-label="Authentication mode">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'signup'}
            className={`auth-dialog__tab ${tab === 'signup' ? 'auth-dialog__tab--active' : ''}`}
            onClick={() => setTab('signup')}
          >
            New Learner • Sign Up
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'login'}
            className={`auth-dialog__tab ${tab === 'login' ? 'auth-dialog__tab--active' : ''}`}
            onClick={() => setTab('login')}
          >
            Returning User • Log In
          </button>
        </div>

        {tab === 'signup' ? (
          <form className="auth-form" onSubmit={handleSignupSubmit} noValidate>
            <div className="auth-form__grid">
              <div className="field">
                <label htmlFor="auth-fullName">Full name *</label>
                <input
                  id="auth-fullName"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  aria-invalid={Boolean(errors.fullName)}
                  placeholder="Aarav Sharma"
                />
                {errors.fullName && <span className="field-error">{errors.fullName}</span>}
              </div>

              <div className="field">
                <label htmlFor="auth-email">Email address *</label>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="you@example.com"
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="field">
                <label htmlFor="auth-mobile">Mobile number *</label>
                <input
                  id="auth-mobile"
                  type="tel"
                  autoComplete="tel"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  aria-invalid={Boolean(errors.mobile)}
                  placeholder="+91 98765 43210"
                />
                {errors.mobile && <span className="field-error">{errors.mobile}</span>}
              </div>

              <div className="field">
                <label htmlFor="auth-city">City *</label>
                <input
                  id="auth-city"
                  type="text"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  aria-invalid={Boolean(errors.city)}
                  placeholder="Bengaluru"
                />
                {errors.city && <span className="field-error">{errors.city}</span>}
              </div>

              <div className="field">
                <label htmlFor="auth-education">Current education level *</label>
                <select
                  id="auth-education"
                  value={form.educationLevel}
                  onChange={(e) => setForm({ ...form, educationLevel: e.target.value })}
                  aria-invalid={Boolean(errors.educationLevel)}
                >
                  <option value="">Select education level</option>
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
                {errors.educationLevel && <span className="field-error">{errors.educationLevel}</span>}
              </div>

              <div className="field">
                <label htmlFor="auth-course">Course / specialisation *</label>
                <input
                  id="auth-course"
                  type="text"
                  value={form.course}
                  onChange={(e) => setForm({ ...form, course: e.target.value })}
                  aria-invalid={Boolean(errors.course)}
                  placeholder="BBA Marketing / B.Tech CSE"
                />
                {errors.course && <span className="field-error">{errors.course}</span>}
              </div>

              <div className="field field--full">
                <label htmlFor="auth-college">College / university *</label>
                <input
                  id="auth-college"
                  type="text"
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  aria-invalid={Boolean(errors.college)}
                  placeholder="Your college, university, or workplace"
                />
                {errors.college && <span className="field-error">{errors.college}</span>}
              </div>
            </div>

            <label className="auth-consent">
              <input
                type="checkbox"
                checked={form.marketingConsent}
                onChange={(e) => setForm({ ...form, marketingConsent: e.target.checked })}
              />
              <span>
                I consent to receiving workshop updates, new toolkit releases, and learning resources
                from FREAK SCHOOL (optional).
              </span>
            </label>

            <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
              {targetTool ? `Create Free Account & Open ${targetTool.shortName}` : 'Create Free Account'}
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleLoginSubmit} noValidate>
            <div className="field">
              <label htmlFor="auth-login-email">Registered email address</label>
              <input
                id="auth-login-email"
                type="email"
                autoComplete="email"
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  setLoginError('');
                }}
                aria-invalid={Boolean(loginError)}
                placeholder="you@example.com"
              />
              {loginError && <span className="field-error">{loginError}</span>}
            </div>

            <p className="muted-on-dark" style={{ fontSize: '0.88rem' }}>
              Your saved activity across FREAK Brand Builder and all toolkit tools will be restored
              automatically when you log back in.
            </p>

            <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
              {targetTool ? `Log In & Continue to ${targetTool.shortName}` : 'Log In & Resume Progress'}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
