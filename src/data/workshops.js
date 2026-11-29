/**
 * Editable Workshops catalogue (Sections 4.8 and 10).
 * Only workshops with `published: true` and `status === 'upcoming'` appear in upcoming lists.
 * Completed workshops are excluded from upcoming views and archived cleanly.
 */
export const workshopsData = [
  {
    id: 'ws-brand-sprint',
    slug: 'brand-thinking-in-practice-workshop',
    published: true,
    status: 'upcoming',
    isPlaceholder: true,
    title: 'Brand Thinking in Practice: From Idea to Positioning (Placeholder)',
    shortDescription:
      'An interactive hands-on workshop where students dissect real brand dilemmas and draft a crisp positioning brief.',
    dateConfirmed: false,
    dateTimeLabel: 'Date & Time to be announced (Upcoming Cohort)',
    durationConfirmed: true,
    durationLabel: '2.5 Hours (Interactive Session)',
    format: 'Online Live Workshop',
    locationConfirmed: false,
    locationOrInstructions: 'Online joining link shared via email upon registration.',
    overview:
      'Designed as an energetic introduction to how FREAK SCHOOL teaches brand strategy. Instead of watching slides, participants work through a live brand challenge in small steps and compare trade-offs.',
    whatYouWillLearn: [
      'Why clear positioning requires choosing who you are NOT for.',
      'How to diagnose weak messaging on real consumer websites.',
      'How to apply the Brand Builder workflow to your own venture or case.',
    ],
    whoShouldAttend: [
      'Management students (BBA, BMS, MBA/PGDM) curious about practical brand work.',
      'First-year engineering students exploring business and product narratives.',
      'Aspiring founders testing an early-stage brand concept.',
    ],
    topicsCovered: [
      'Audience tension vs demographic labels',
      'Differentiation matrices in crowded categories',
      'Translating positioning into real copy',
    ],
    activities: [
      'Live critique of two contrasting category brands',
      '25-minute guided positioning sprint using a structured worksheet',
      'Open Q&A with an industry practitioner',
    ],
  },
  {
    id: 'ws-ai-workflows',
    slug: 'practical-ai-workflows-for-students',
    published: true,
    status: 'upcoming',
    isPlaceholder: true,
    title: 'Practical AI Workflows for Business & Engineering Students (Placeholder)',
    shortDescription:
      'Move beyond generic prompts—learn structured workflows for research synthesis, problem framing, and critical verification.',
    dateConfirmed: false,
    dateTimeLabel: 'Date & Time to be announced (Upcoming Cohort)',
    durationConfirmed: true,
    durationLabel: '2 Hours (Hands-On Lab)',
    format: 'Hybrid / Online (Format details confirmed per batch)',
    locationConfirmed: false,
    locationOrInstructions: 'Confirmed format & joining instructions sent after registration.',
    overview:
      'AI tools are everywhere, yet most students only use them for surface-level summaries. This workshop builds practical judgment: when AI accelerates analysis, where it hallucinates, and how to stay in control of the thinking.',
    whatYouWillLearn: [
      'Structuring multi-step research and critique prompts.',
      'Using AI as a sparring partner for product and business cases.',
      'Verifying claims and keeping human judgment central.',
    ],
    whoShouldAttend: [
      'First-year engineering students building smarter study & project workflows.',
      'Management students preparing case studies and market analyses.',
      'Working professionals looking to streamline routine analytical tasks.',
    ],
    topicsCovered: [
      'Context-rich prompting vs one-line queries',
      'Case synthesis & structured critique loops',
      'Verification checklists and common failure modes',
    ],
    activities: [
      'Live prompt transformation drill (weak vs structured)',
      'Mini case stress-test inside FREAK AI Playground',
    ],
  },
  {
    id: 'ws-product-teardown',
    slug: 'product-teardown-live-lab',
    published: true,
    status: 'upcoming',
    isPlaceholder: true,
    title: 'Product Teardown Lab: How Real Digital Products Solve Friction (Placeholder)',
    shortDescription:
      'Step inside a real product review—evaluate onboarding, user intent, and V1 scope choices in a guided session.',
    dateConfirmed: false,
    dateTimeLabel: 'Date & Time to be announced (Upcoming Cohort)',
    durationConfirmed: false,
    durationLabel: 'Duration to be confirmed',
    format: 'Online Live Session',
    locationConfirmed: false,
    locationOrInstructions: 'Joining instructions sent upon registration.',
    overview:
      'Learn how product thinkers evaluate digital experiences systematically—spotting friction, mapping user motivation, and proposing grounded improvements.',
    whatYouWillLearn: [
      'Conducting a structured 15-minute product teardown.',
      'Distinguishing cosmetic UI complaints from core workflow friction.',
      'Framing practical product improvements in plain language.',
    ],
    whoShouldAttend: [
      'Engineering and management students exploring product roles.',
      'Aspiring builders preparing their first digital product ideas.',
    ],
    topicsCovered: [
      'First-mile onboarding anatomy',
      'Friction logging and prioritisation',
      'Writing crisp V1 improvement hypotheses',
    ],
    activities: [
      'Guided live teardown of a consumer web flow',
      'Rapid prioritisation exercise with mentor feedback',
    ],
  },
  {
    id: 'ws-archived-past',
    slug: 'completed-campus-kickoff',
    published: true,
    status: 'completed',
    isPlaceholder: true,
    title: 'Archived Past Workshop (Should Not Appear in Upcoming)',
    shortDescription: 'Completed workshop kept in archive state per Section 10.2.',
    dateConfirmed: true,
    dateTimeLabel: 'Completed',
    durationConfirmed: true,
    durationLabel: '2 Hours',
    format: 'Online',
    locationConfirmed: false,
    locationOrInstructions: 'Archived.',
    overview: 'Archived.',
    whatYouWillLearn: [],
    whoShouldAttend: [],
    topicsCovered: [],
    activities: [],
  },
];

export function getUpcomingWorkshops() {
  return workshopsData.filter((w) => w.published && w.status === 'upcoming');
}

export function getWorkshopBySlug(slug) {
  return workshopsData.find((w) => w.published && w.slug === slug);
}
