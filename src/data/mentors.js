/**
 * Single source of truth for Mentor profiles (shared between Home 4.7 and About Us 5.5).
 * Toggle `published: false` to hide/unpublish a mentor profile without deleting data.
 * Profile entries are structured placeholders ready for content-owner confirmation.
 */
export const mentorsData = [
  {
    id: 'mentor-1',
    published: true,
    isPlaceholder: true,
    initials: 'AK',
    accentColor: '#0860F5',
    name: 'Mentor Profile 01 (Editable Placeholder)',
    designation: 'Brand Strategy & Consumer Growth Lead',
    experience: 'Industry Practitioner • Brand & Marketing',
    shortIntro:
      'Guides learners through consumer positioning, narrative clarity, and practical brand architecture exercises.',
    fullBio:
      'Approved mentor biography pending content owner sign-off. Experienced in helping early-stage and established consumer teams turn product insights into coherent brand systems.',
    expertise: ['Brand Positioning', 'Consumer Insights', 'Go-To-Market'],
  },
  {
    id: 'mentor-2',
    published: true,
    isPlaceholder: true,
    initials: 'RS',
    accentColor: '#101322',
    name: 'Mentor Profile 02 (Editable Placeholder)',
    designation: 'Product Management & Digital Strategy',
    experience: 'Industry Practitioner • Product & Tech',
    shortIntro:
      'Mentors students on problem framing, user flows, prioritisation trade-offs, and product teardown sprints.',
    fullBio:
      'Approved mentor biography pending content owner sign-off. Works with cross-functional engineering and business teams on product discovery and structured decision-making.',
    expertise: ['Product Thinking', 'User Discovery', 'Roadmapping'],
  },
  {
    id: 'mentor-3',
    published: true,
    isPlaceholder: true,
    initials: 'MV',
    accentColor: '#0860F5',
    name: 'Mentor Profile 03 (Editable Placeholder)',
    designation: 'Applied AI Workflows & Business Operations',
    experience: 'Industry Practitioner • AI & Operations',
    shortIntro:
      'Helps management and engineering learners integrate practical AI tools into research, analysis, and execution.',
    fullBio:
      'Approved mentor biography pending content owner sign-off. Focuses on practical workflow automation, structured prompting, and real-world operational problem solving.',
    expertise: ['Applied AI Tools', 'Structured Problem-Solving', 'Operations'],
  },
  {
    id: 'mentor-4',
    published: true,
    isPlaceholder: true,
    initials: 'NP',
    accentColor: '#101322',
    name: 'Mentor Profile 04 (Editable Placeholder)',
    designation: 'Career Architecture & Commercial Communication',
    experience: 'Industry Practitioner • Career & Leadership',
    shortIntro:
      'Coaches learners on portfolio storytelling, ATS-ready resumes, and articulating problem-solving impact.',
    fullBio:
      'Approved mentor biography pending content owner sign-off. Supports undergraduate and postgraduate talent transitioning from academic projects to industry roles.',
    expertise: ['Portfolio Storytelling', 'Resume Strategy', 'Case Communication'],
  },
  {
    id: 'mentor-draft',
    published: false,
    isPlaceholder: true,
    initials: 'XX',
    accentColor: '#0860F5',
    name: 'Unpublished Draft Mentor',
    designation: 'Pending Profile',
    experience: 'Draft',
    shortIntro: 'This profile is unpublished and will not render on Home or About Us.',
    fullBio: 'Draft record demonstrating publish/unpublish filtering.',
    expertise: ['Draft'],
  },
];

export function getPublishedMentors() {
  return mentorsData.filter((mentor) => mentor.published);
}
