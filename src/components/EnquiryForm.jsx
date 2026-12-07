import { useEffect, useId, useMemo, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { getPublishedProgrammes } from '../data/programmes';
import { getUpcomingWorkshops } from '../data/workshops';
import { useAuth } from '../context/AuthContext';
import { trackCtaClick } from '../data/siteConfig';
import './EnquiryForm.css';

const EDUCATION_LEVELS = [
  'Bachelor’s Management (BBA / BMS / B.Com)',
  'Master’s Management (MBA / PGDM)',
  'First-Year Engineering Student',
  'Engineering (2nd–4th Year)',
  'Working Professional',
  'Aspiring Entrepreneur',
  'Other',
];

const INQUIRY_TYPES = [
  'Programme Enquiry / Application',
  'Workshop Registration',
  'General Question',
  'Campus / Institutional Collaboration',
];

/**
 * Common Enquiry Form (Sections 9.11, 10.4, 11.2, and 12).
 * Automatically carries programme or workshop context when launched from a detail page.
 */
export function EnquiryForm({
  preselectedInterest = '',
  preselectedType = '',
  contextLabel = '',
}) {
  const formId = useId();
  const { user, saveEnquirySubmission } = useAuth();
  const programmes = useMemo(() => getPublishedProgrammes(), []);
  const workshops = useMemo(() => getUpcomingWorkshops(), []);

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    mobile: user?.mobile || '',
    city: user?.city || '',
    educationLevel: user?.educationLevel || '',
    course: user?.course || '',
    college: user?.college || '',
    professionalStatus: '',
    interest: preselectedInterest,
    enquiryType: preselectedType || (preselectedInterest ? 'Programme Enquiry / Application' : 'General Question'),
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    if (preselectedInterest) {
      setForm((prev) => ({
        ...prev,
        interest: preselectedInterest,
        enquiryType: preselectedType || prev.enquiryType,
      }));
    }
  }, [preselectedInterest, preselectedType]);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,16}$/.test(form.mobile.trim())) {
      next.mobile = 'Please enter a valid mobile number (8–16 digits).';
    }
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.educationLevel) next.educationLevel = 'Please select your current education level.';
    if (!form.course.trim()) next.course = 'Please enter your course or specialisation.';
    if (!form.college.trim()) next.college = 'Please enter your college, university, or workplace.';
    if (!form.interest) next.interest = 'Please choose a programme, workshop, or general option.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting || submittedRecord) return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    // Prevent accidental duplicate submissions and persist cleanly
    const payload = { ...form };
    saveEnquirySubmission(payload);
    trackCtaClick('enquiry_form_submitted', {
      interest: payload.interest,
      enquiryType: payload.enquiryType,
    });
    setSubmittedRecord(payload);
    setSubmitting(false);
  };

  if (submittedRecord) {
    return (
      <div className="enquiry-success" role="status" aria-live="polite">
        <div className="enquiry-success__icon" aria-hidden="true">
          <CheckCircle2 size={32} />
        </div>
        <span className="eyebrow">Enquiry Recorded</span>
        <h3 className="enquiry-success__title">Thank you, {submittedRecord.fullName}.</h3>
        <p className="prose">
          We have captured your submission for <strong>{submittedRecord.interest}</strong> (
          {submittedRecord.enquiryType}). Our team will follow up at{' '}
          <strong>{submittedRecord.email}</strong>.
        </p>
        <button
          type="button"
          className="btn btn--outline-cream btn--sm"
          onClick={() => {
            setSubmittedRecord(null);
            setForm((prev) => ({ ...prev, message: '' }));
          }}
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      {contextLabel && (
        <div className="enquiry-context-banner">
          <span className="meta-tag" style={{ color: 'var(--color-accent)', borderColor: 'var(--color-accent)' }}>
            Pre-filled Context
          </span>
          <span>{contextLabel}</span>
        </div>
      )}

      <fieldset className="enquiry-fieldset">
        <legend className="enquiry-legend">01 • Personal Information</legend>
        <div className="enquiry-grid">
          <div className="field">
            <label htmlFor={`${formId}-fullName`}>Full name *</label>
            <input
              id={`${formId}-fullName`}
              type="text"
              autoComplete="name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              aria-invalid={Boolean(errors.fullName)}
              placeholder="Your full name"
            />
            {errors.fullName && <span className="field-error">{errors.fullName}</span>}
          </div>

          <div className="field">
            <label htmlFor={`${formId}-email`}>Email address *</label>
            <input
              id={`${formId}-email`}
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
            <label htmlFor={`${formId}-mobile`}>Mobile number *</label>
            <input
              id={`${formId}-mobile`}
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
            <label htmlFor={`${formId}-city`}>City *</label>
            <input
              id={`${formId}-city`}
              type="text"
              autoComplete="address-level2"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              aria-invalid={Boolean(errors.city)}
              placeholder="Mumbai / Bengaluru / Delhi"
            />
            {errors.city && <span className="field-error">{errors.city}</span>}
          </div>
        </div>
      </fieldset>

      <fieldset className="enquiry-fieldset">
        <legend className="enquiry-legend">02 • Education & Professional Background</legend>
        <div className="enquiry-grid">
          <div className="field">
            <label htmlFor={`${formId}-education`}>Current education level *</label>
            <select
              id={`${formId}-education`}
              value={form.educationLevel}
              onChange={(e) => setForm({ ...form, educationLevel: e.target.value })}
              aria-invalid={Boolean(errors.educationLevel)}
            >
              <option value="">Select level</option>
              {EDUCATION_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
            {errors.educationLevel && <span className="field-error">{errors.educationLevel}</span>}
          </div>

          <div className="field">
            <label htmlFor={`${formId}-course`}>Course / specialisation *</label>
            <input
              id={`${formId}-course`}
              type="text"
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              aria-invalid={Boolean(errors.course)}
              placeholder="e.g. MBA Marketing / B.Tech First Year"
            />
            {errors.course && <span className="field-error">{errors.course}</span>}
          </div>

          <div className="field">
            <label htmlFor={`${formId}-college`}>College / university *</label>
            <input
              id={`${formId}-college`}
              type="text"
              value={form.college}
              onChange={(e) => setForm({ ...form, college: e.target.value })}
              aria-invalid={Boolean(errors.college)}
              placeholder="Institution or company name"
            />
            {errors.college && <span className="field-error">{errors.college}</span>}
          </div>

          <div className="field">
            <label htmlFor={`${formId}-status`}>Current professional status (if applicable)</label>
            <input
              id={`${formId}-status`}
              type="text"
              value={form.professionalStatus}
              onChange={(e) => setForm({ ...form, professionalStatus: e.target.value })}
              placeholder="Student / Intern / Analyst / Founder"
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="enquiry-fieldset">
        <legend className="enquiry-legend">03 • Enquiry Details</legend>
        <div className="enquiry-grid">
          <div className="field">
            <label htmlFor={`${formId}-interest`}>Interested programme or workshop *</label>
            <select
              id={`${formId}-interest`}
              value={form.interest}
              onChange={(e) => setForm({ ...form, interest: e.target.value })}
              aria-invalid={Boolean(errors.interest)}
            >
              <option value="">Select programme or workshop</option>
              <optgroup label="Programmes">
                {programmes.map((p) => (
                  <option key={p.id} value={`Programme: ${p.name}`}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Upcoming Workshops">
                {workshops.map((w) => (
                  <option key={w.id} value={`Workshop: ${w.title}`}>
                    {w.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Other">
                <option value="General FREAK SCHOOL Enquiry">General FREAK SCHOOL Enquiry</option>
                <option value="FREAK Toolkit Feedback / Question">FREAK Toolkit Question</option>
              </optgroup>
            </select>
            {errors.interest && <span className="field-error">{errors.interest}</span>}
          </div>

          <div className="field">
            <label htmlFor={`${formId}-type`}>Type of enquiry</label>
            <select
              id={`${formId}-type`}
              value={form.enquiryType}
              onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
            >
              {INQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="field field--full">
            <label htmlFor={`${formId}-message`}>Additional message or question</label>
            <textarea
              id={`${formId}-message`}
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us what you are hoping to learn or ask..."
            />
          </div>
        </div>
      </fieldset>

      <button type="submit" className="btn btn--primary" disabled={submitting}>
        <Send size={16} aria-hidden="true" />
        {submitting ? 'Submitting...' : 'Submit Enquiry'}
      </button>
    </form>
  );
}
