import logoImg from '../assets/freak-logo.jpg';

/**
 * FREAK SCHOOL Brand Mark & Lockup.
 * Uses the uploaded brand mark image alongside crisp vector/typographic lockup.
 */
export function BrandMark({ size = 40, showWordmark = true, lightText = true }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.7rem',
      }}
    >
      <img
        src={logoImg}
        alt="FREAK SCHOOL logo mark"
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          objectFit: 'cover',
          borderRadius: '8px',
          flexShrink: 0,
        }}
      />
      {showWordmark && (
        <span
          style={{
            display: 'flex',
            flexDirection: 'column',
            lineHeight: 0.96,
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: lightText ? 'var(--color-text)' : 'var(--color-ink-cream)',
          }}
        >
          <span style={{ fontSize: '1.06rem' }}>FREAK</span>
          <span style={{ fontSize: '0.76rem', letterSpacing: '0.1em', opacity: 0.85 }}>SCHOOL</span>
        </span>
      )}
    </span>
  );
}
