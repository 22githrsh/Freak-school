/**
 * Editable site-wide configuration, navigation, contact placeholders, and community links.
 * Update values here without modifying page or layout components.
 */
export const siteConfig = {
  brandName: 'FREAK SCHOOL',
  tagline: 'Practical, industry-relevant skills beyond traditional classrooms.',
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Programmes', to: '/programmes' },
    { label: 'FREAK Toolkit', to: '/toolkit' },
    { label: 'Workshops', to: '/workshops' },
    { label: 'FREAK Community', to: '/community' },
    { label: 'Contact Us', to: '/contact' },
  ],
  contact: {
    phone: '+91 00000 00000 (Placeholder — pending confirmation)',
    phoneHref: null,
    email: 'hello@freakschool.example (Placeholder — pending confirmation)',
    emailHref: 'mailto:hello@freakschool.example',
    businessHours: 'Monday – Saturday, 10:00 AM – 6:30 PM IST (Placeholder)',
    officeAddressConfirmed: false,
    officeAddressNote:
      'Physical office/campus address and embedded map directions will appear here once officially confirmed.',
  },
  communityLinks: {
    whatsappUrl: 'https://chat.whatsapp.com/freak-school-placeholder',
    whatsappConfirmed: false,
    socials: [
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@freakschool',
        url: 'https://instagram.com',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'FREAK SCHOOL',
        url: 'https://linkedin.com',
      },
      {
        id: 'youtube',
        label: 'YouTube',
        handle: 'FREAK SCHOOL',
        url: 'https://youtube.com',
      },
    ],
  },
  legal: {
    copyright: `© ${new Date().getFullYear()} FREAK SCHOOL. All rights reserved.`,
    privacyRoute: '/privacy',
    termsRoute: '/terms',
  },
};

/**
 * Lightweight client-side analytics tracker for CTA and conversion clicks (Section 4.10).
 */
export function trackCtaClick(eventName, payload = {}) {
  const entry = {
    event: eventName,
    payload,
    timestamp: new Date().toISOString(),
  };

  try {
    const existing = JSON.parse(sessionStorage.getItem('freak_analytics_log') || '[]');
    existing.push(entry);
    sessionStorage.setItem('freak_analytics_log', JSON.stringify(existing.slice(-50)));
  } catch {
    // Ignore storage quota errors
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('freak:analytics', { detail: entry }));
  }
}
