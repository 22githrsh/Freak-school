/**
 * Editable Programmes catalogue & detail schema (Sections 4.4, 8, and 9).
 * Only programmes with `published: true` appear publicly.
 * Audience, duration, format, and location appear only when their `confirmed` flags are true.
 */

export const programmeCategories = [
  'All',
  'Business & Management',
  'Product & Technology',
  'Career Development',
  'Marketing & Branding',
];

export const programmesData = [
  {
    id: 'prog-brand-building',
    slug: 'applied-brand-building-strategy',
    published: true,
    featuredOnHome: true,
    category: 'Marketing & Branding',
    code: 'PRG-01',
    name: 'Applied Brand Building & Strategy (Placeholder Title)',
    shortDescription:
      'Learn how consumer brands define positioning, articulate differentiation, and translate strategy into real market narratives.',
    visualTheme: 'blue',
    audienceConfirmed: true,
    audienceSummary: 'Management students (UG & PG) and aspiring brand builders',
    durationConfirmed: false,
    durationLabel: 'Schedule & cohort dates to be confirmed',
    durationDetails: {
      totalDuration: 'To be confirmed by programme team',
      sessionsCount: 'To be confirmed',
      sessionLength: 'To be confirmed',
      schedule: 'Cohort schedule pending announcement',
      cohortDates: 'Next cohort dates opening soon',
    },
    formatConfirmed: true,
    format: 'Hybrid (Live Interactive Sessions + Practical Sprints)',
    locationConfirmed: false,
    locationDetails: 'Offline venue details will be shared upon cohort confirmation.',
    overview:
      'Built around real consumer scenarios rather than abstract definitions, this programme walks participants through how brands earn attention, clarity, and trust. Connected directly to the FREAK Brand Builder learning track, participants move from market observation to concrete positioning work.',
    whoShouldAttend: [
      'Bachelor’s and Master’s management students wanting hands-on brand clarity beyond textbook frameworks.',
      'Aspiring entrepreneurs shaping an early-stage product or service narrative.',
      'Early-career professionals transitioning into brand, growth, or marketing roles.',
    ],
    prerequisites: 'No prior marketing work experience required; curiosity and willingness to complete weekly briefs.',
    learningOutcomes: [
      'Distinguish genuine positioning from surface-level taglines and visual styling.',
      'Map target audiences, unmet tension points, and competitive white space.',
      'Structure a coherent brand story backed by customer and category reasoning.',
      'Critique real and fictional brand campaigns using practical evaluation criteria.',
    ],
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Understanding Value & Market Positioning',
        topics: ['Category entry points', 'Audience tension mapping', 'Positioning trade-offs'],
        explanation:
          'Examine why most brands sound identical and how deliberate strategic sacrifices create memorability.',
        objective: 'Draft a sharp one-page positioning thesis for a live or challenge brand.',
      },
      {
        moduleNumber: '02',
        title: 'Brand Architecture & Messaging Systems',
        topics: ['Value proposition hierarchy', 'Tone of voice principles', 'Proof points'],
        explanation:
          'Turn strategic choices into clear language that holds across landing pages, pitches, and packaging.',
        objective: 'Build a structured messaging matrix tested against real customer objections.',
      },
      {
        moduleNumber: '03',
        title: 'Case Deconstruction & Market Rollout',
        topics: ['Consumer case studies', 'Launch sequencing', 'Channel fit'],
        explanation:
          'Break down how emerging and established brands introduce ideas to sceptical audiences.',
        objective: 'Present a practical launch brief and critique peer strategies.',
      },
    ],
    projects: [
      {
        title: 'Brand Positioning Teardown',
        description:
          'Select an existing consumer brand and audit its positioning gaps, audience cues, and messaging clarity.',
        expectedOutput: 'Structured teardown deck (editable template provided).',
      },
      {
        title: 'End-to-End Brand Strategy Brief',
        description:
          'Apply every framework to either your own venture idea or a FREAK Brand Builder challenge case.',
        expectedOutput: 'Complete positioning, voice, and rollout brief reviewed in mentor critique.',
      },
    ],
    skills: [
      'Market Positioning',
      'Audience Research',
      'Brand Storytelling',
      'Competitive Mapping',
      'Strategic Critique',
      'Brief Writing',
    ],
    careerApplications: [
      'Preparing stronger marketing and brand internship portfolios.',
      'Applying structured brand reasoning in case competitions and campus projects.',
      'Building a sharper narrative when launching a student venture or side project.',
    ],
    faqs: [
      {
        question: 'Do I need prior marketing coursework to join?',
        answer:
          'No. Concepts are introduced from first principles using practical examples before moving into guided assignments.',
      },
      {
        question: 'Are cohort dates finalised yet?',
        answer:
          'Final cohort dates and exact session timings are pending confirmation. Submitting an enquiry lets our team update you directly once confirmed.',
      },
      {
        question: 'Does completing this programme guarantee a job or placement?',
        answer:
          'No. FREAK SCHOOL focuses on practical capability building, real-world assignments, and mentor feedback rather than placement guarantees.',
      },
    ],
  },
  {
    id: 'prog-product-thinking',
    slug: 'product-thinking-digital-execution',
    published: true,
    featuredOnHome: true,
    category: 'Product & Technology',
    code: 'PRG-02',
    name: 'Product Thinking & Digital Execution (Placeholder Title)',
    shortDescription:
      'Bridge technical foundations and business logic through user discovery, problem framing, and structured product sprints.',
    visualTheme: 'navy',
    audienceConfirmed: true,
    audienceSummary: 'First-year engineering students, management learners, and aspiring PMs',
    durationConfirmed: false,
    durationLabel: 'Duration & cohort dates pending confirmation',
    durationDetails: {
      totalDuration: 'To be confirmed by programme team',
      sessionsCount: 'To be confirmed',
      sessionLength: 'To be confirmed',
      schedule: 'Evening / weekend options under review',
      cohortDates: 'Upcoming cohort schedule pending',
    },
    formatConfirmed: true,
    format: 'Online Live Cohort + Guided Playground Exercises',
    locationConfirmed: false,
    locationDetails: 'Delivered online; joining instructions shared upon registration.',
    overview:
      'Designed specifically for students who want to understand how real software and digital products go from vague user frustration to shipped features. Ideal for first-year engineering students looking beyond syntax and management students exploring product roles.',
    whoShouldAttend: [
      'First-year engineering students eager to understand why products succeed beyond writing code.',
      'Management students curious about product management and digital problem-solving.',
      'Working professionals collaborating closely with engineering or design teams.',
    ],
    prerequisites: 'None. Familiarity with everyday digital apps is enough.',
    learningOutcomes: [
      'Separate root user problems from premature feature wishlists.',
      'Write clear problem statements, user flows, and prioritisation rationale.',
      'Evaluate product decisions using constraints, effort, and user value.',
      'Use modern product and AI tools to prototype ideas rapidly.',
    ],
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Problem Framing & User Discovery',
        topics: ['Symptom vs root cause', 'Structured user interviews', 'Jobs-to-be-done lens'],
        explanation:
          'Practise uncovering what users actually struggle with instead of jumping straight to solutions.',
        objective: 'Produce a crisp problem discovery note based on real user observations.',
      },
      {
        moduleNumber: '02',
        title: 'Flows, Scope & Trade-Offs',
        topics: ['Core user journeys', 'Edge cases', 'Scope cutting for V1'],
        explanation:
          'Learn how product teams decide what belongs in Version 1 and what gets intentionally left out.',
        objective: 'Map a complete V1 feature flow with clear non-goals.',
      },
      {
        moduleNumber: '03',
        title: 'Product Metrics & Iteration',
        topics: ['Leading vs lagging signals', 'Qualitative feedback loops', 'Product teardowns'],
        explanation:
          'Understand how teams measure whether a shipped change actually solved the user problem.',
        objective: 'Present a full product teardown and V1 improvement proposal.',
      },
    ],
    projects: [
      {
        title: 'Everyday Product Friction Audit',
        description:
          'Diagnose a real onboarding or workflow bottleneck in a digital product students use weekly.',
        expectedOutput: 'Annotated user flow breakdown and redesigned V1 proposal.',
      },
      {
        title: 'One-Page Product Spec Sprint',
        description:
          'Write a realistic mini-PRD covering problem, audience, scope boundaries, and success checks.',
        expectedOutput: 'Peer- and mentor-reviewed product specification document.',
      },
    ],
    skills: [
      'Problem Framing',
      'User Journey Mapping',
      'Prioritisation',
      'Spec Writing',
      'Product Critique',
      'Cross-Functional Clarity',
    ],
    careerApplications: [
      'Structuring student technical projects around real user needs rather than toy demos.',
      'Developing clarity for product internships, startup roles, and hackathon builds.',
      'Collaborating more effectively between engineering, design, and business teams.',
    ],
    faqs: [
      {
        question: 'Do I need to know how to code to take this programme?',
        answer:
          'No coding background is required. The focus is on structured product thinking, user discovery, and practical specifications.',
      },
      {
        question: 'Is this suitable for first-year engineering students?',
        answer:
          'Yes. It is intentionally designed so first-year engineering students build product intuition alongside their early technical coursework.',
      },
    ],
  },
  {
    id: 'prog-business-problem-solving',
    slug: 'real-world-business-problem-solving',
    published: true,
    featuredOnHome: true,
    category: 'Business & Management',
    code: 'PRG-03',
    name: 'Real-World Business Problem Solving (Placeholder Title)',
    shortDescription:
      'Tackle ambiguous commercial cases, operational trade-offs, and AI-augmented analysis the way industry teams actually work.',
    visualTheme: 'ivory',
    audienceConfirmed: true,
    audienceSummary: 'Management undergraduates, master’s students, and working professionals',
    durationConfirmed: false,
    durationLabel: 'Duration & cohort dates pending confirmation',
    durationDetails: {
      totalDuration: 'To be confirmed by programme team',
      sessionsCount: 'To be confirmed',
      sessionLength: 'To be confirmed',
      schedule: 'To be announced',
      cohortDates: 'Cohort dates pending confirmation',
    },
    formatConfirmed: false,
    format: 'Format to be confirmed (Online / Hybrid)',
    locationConfirmed: false,
    locationDetails: 'Details will be updated once the cohort format is locked.',
    overview:
      'A practical laboratory for structured commercial thinking. Instead of memorising static SWOT grids, learners work through messy business cases—diagnosing unit economics, customer retention friction, and operational constraints.',
    whoShouldAttend: [
      'Management students preparing for real-world internships, live projects, and case discussions.',
      'Working professionals sharpening structured communication and analytical framing.',
      'Aspiring entrepreneurs stress-testing business assumptions before committing capital.',
    ],
    prerequisites: 'Open to all motivated learners across disciplines.',
    learningOutcomes: [
      'Break ambiguous business challenges into testable hypotheses.',
      'Communicate recommendations clearly using concise executive structure.',
      'Apply practical spreadsheet and AI workflows to speed up structured analysis.',
    ],
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Structuring Ambiguous Problems',
        topics: ['Issue trees', 'Hypothesis-first thinking', 'Separating noise from signal'],
        explanation:
          'Practise turning broad, vague business questions into clear decision trees.',
        objective: 'Build an issue breakdown for an assigned business bottleneck.',
      },
      {
        moduleNumber: '02',
        title: 'Commercial & Operational Trade-Offs',
        topics: ['Margin vs growth tensions', 'Customer acquisition reality', 'Execution constraints'],
        explanation:
          'Work through realistic trade-offs where every option has a cost.',
        objective: 'Write a 2-page decision memo defending a commercial recommendation.',
      },
    ],
    projects: [
      {
        title: 'Live Business Case Memo',
        description:
          'Diagnose a real-world growth or operational challenge and propose an actionable 90-day plan.',
        expectedOutput: 'Executive decision memo and 5-minute structured walkthrough.',
      },
    ],
    skills: [
      'Structured Thinking',
      'Decision Memos',
      'Commercial Intuition',
      'Case Analysis',
      'AI-Assisted Research',
    ],
    careerApplications: [
      'Stronger performance in case interviews, live industry projects, and consulting clubs.',
      'Clearer communication when pitching recommendations to managers or founders.',
    ],
    faqs: [
      {
        question: 'How is this different from college case competitions?',
        answer:
          'Rather than optimising for flashy slide counts, we focus on rigorous problem framing, realistic constraints, and candid mentor critique.',
      },
    ],
  },
  {
    id: 'prog-career-readiness',
    slug: 'career-architecture-industry-readiness',
    published: true,
    featuredOnHome: false,
    category: 'Career Development',
    code: 'PRG-04',
    name: 'Career Architecture & Industry Readiness (Placeholder Title)',
    shortDescription:
      'Build authentic proof of work, sharpen ATS-ready resumes, and communicate problem-solving clarity without fluff.',
    visualTheme: 'blue',
    audienceConfirmed: true,
    audienceSummary: 'Final-year students, fresh graduates, and early-career professionals',
    durationConfirmed: false,
    durationLabel: 'Duration pending confirmation',
    durationDetails: {
      totalDuration: 'To be confirmed',
      sessionsCount: 'To be confirmed',
      sessionLength: 'To be confirmed',
      schedule: 'To be confirmed',
      cohortDates: 'To be confirmed',
    },
    formatConfirmed: true,
    format: 'Online Cohort + Toolkit Integration',
    locationConfirmed: false,
    locationDetails: 'Online delivery.',
    overview:
      'Helps students translate academic and project experience into compelling proof of work. Integrates directly with FREAK Career Compass, FREAK ATS Check, and FREAK Skill Quiz.',
    whoShouldAttend: [
      'Undergraduate and postgraduate students preparing for internships or full-time roles.',
      'Career switchers needing clearer positioning of transferable skills.',
    ],
    prerequisites: 'Bring an existing draft resume or project summary.',
    learningOutcomes: [
      'Audit and rewrite resume bullets around measurable action and context.',
      'Identify role-specific skill gaps using structured self-assessment.',
      'Present a concise portfolio of applied mini-projects.',
    ],
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Direction & Role Mapping',
        topics: ['Role families', 'Skill signal mapping', 'Proof-of-work plans'],
        explanation: 'Move beyond generic job titles to understand what different teams actually value.',
        objective: 'Define a realistic 60-day skill & project roadmap.',
      },
      {
        moduleNumber: '02',
        title: 'Resume Craft & Portfolio Storytelling',
        topics: ['ATS readability', 'Impact framing', 'Case walkthroughs'],
        explanation: 'Strip away buzzwords and present credible, verifiable work clearly.',
        objective: 'Produce an updated ATS-checked resume and project brief.',
      },
    ],
    projects: [
      {
        title: 'Proof-of-Work Portfolio Sprint',
        description: 'Package two applied exercises into concise, recruiter-readable project briefs.',
        expectedOutput: 'Updated resume + two structured project case cards.',
      },
    ],
    skills: ['Resume Structuring', 'ATS Clarity', 'Role Mapping', 'Interview Storytelling'],
    careerApplications: [
      'Communicating student work clearly to hiring managers and founders.',
      'Focusing preparation time on skills with real workplace relevance.',
    ],
    faqs: [
      {
        question: 'Does this programme guarantee interviews or placements?',
        answer:
          'No. We equip you with sharper positioning, stronger proof-of-work habits, and honest feedback—not unsubstantiated placement promises.',
      },
    ],
  },
  {
    id: 'prog-draft-archived',
    slug: 'unpublished-draft-programme',
    published: false,
    featuredOnHome: false,
    category: 'Business & Management',
    code: 'DRAFT',
    name: 'Internal Draft Programme (Unpublished)',
    shortDescription: 'This unpublished record verifies that only published programmes appear publicly.',
    visualTheme: 'navy',
    audienceConfirmed: false,
    audienceSummary: '',
    durationConfirmed: false,
    durationLabel: '',
    durationDetails: {},
    formatConfirmed: false,
    format: '',
    locationConfirmed: false,
    locationDetails: '',
    overview: '',
    whoShouldAttend: [],
    prerequisites: '',
    learningOutcomes: [],
    curriculum: [],
    projects: [],
    skills: [],
    careerApplications: [],
    faqs: [],
  },
];

export function getPublishedProgrammes() {
  return programmesData.filter((p) => p.published);
}

export function getProgrammeBySlug(slug) {
  return programmesData.find((p) => p.published && p.slug === slug);
}
