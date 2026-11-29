export function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';

  return (
    <section className="section section--ivory">
      <div className="container" style={{ maxWidth: '780px' }}>
        <span className="eyebrow">Legal Placeholder</span>
        <h1 className="display-title" style={{ marginTop: '0.75rem' }}>
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
        <p className="lead-copy muted-on-light" style={{ marginTop: '1.25rem' }}>
          {isPrivacy
            ? 'Official FREAK SCHOOL Privacy Policy copy is pending final legal review. Any registration or enquiry details entered in this preview are stored locally in your browser.'
            : 'Official FREAK SCHOOL Terms & Conditions copy is pending final confirmation before launch.'}
        </p>
      </div>
    </section>
  );
}
