/**
 * FREAK Toolkit Directory & Version 1 Learning Experiences (Sections 4.6, 6, and 7).
 * Every tool is 100% free. Public directory is open to all; interactive use requires Sign Up / Login.
 */

export const toolkitTools = [
  {
    id: 'career-compass',
    name: 'FREAK Career Compass',
    shortName: 'Career Compass',
    tag: 'Direction & Skills',
    description: 'A tool for students to explore career directions and understand relevant skills.',
    purpose: 'Clarify practical career tracks across product, brand, business, and tech—and see which foundational skills matter most.',
    statusLabel: 'V1 Interactive Guide',
  },
  {
    id: 'product-playground',
    name: 'FREAK Product Playground',
    shortName: 'Product Playground',
    tag: 'Product Thinking',
    description: 'An interactive experience to understand product thinking and product development.',
    purpose: 'Practise framing user problems, cutting V1 scope, and prioritising trade-offs on realistic product scenarios.',
    statusLabel: 'V1 Interactive Lab',
  },
  {
    id: 'ats-check',
    name: 'FREAK ATS Check',
    shortName: 'ATS Check',
    tag: 'Resume Clarity',
    description: 'A tool related to resume analysis and ATS compatibility.',
    purpose: 'Audit resume structure, action clarity, formatting hygiene, and keyword alignment before applying.',
    statusLabel: 'V1 Resume Reviewer',
  },
  {
    id: 'ai-playground',
    name: 'FREAK AI Playground',
    shortName: 'AI Playground',
    tag: 'Applied AI',
    description: 'A space for students to explore practical applications of AI.',
    purpose: 'Learn structured prompting patterns for market synthesis, problem breakdown, and critical verification.',
    statusLabel: 'V1 Workflow Studio',
  },
  {
    id: 'skill-quiz',
    name: 'FREAK Skill Quiz',
    shortName: 'Skill Quiz',
    tag: 'Knowledge Check',
    description: 'Quizzes to assess business, product and problem-solving knowledge.',
    purpose: 'Test your practical instincts across business, product, and structured reasoning with instant explanations.',
    statusLabel: 'V1 Assessment',
  },
  {
    id: 'brand-builder',
    name: 'FREAK Brand Builder',
    shortName: 'Brand Builder',
    tag: 'Flagship V1 Course Tool',
    description: 'A guided brand-building learning experience for management students.',
    purpose: 'Work step-by-step through brand positioning, quizzes, and case studies—with your own idea or a supplied brand challenge.',
    statusLabel: 'Version 1 • Full Guided Experience',
    featured: true,
  },
];

/**
 * FREAK Brand Builder – Version 1 Structured Learning Data (Section 7)
 * Intentionally simple, guided, educational, and free:
 * - Two entry modes: "Build My Own Brand" & "Solve a Brand Challenge"
 * - Guided explanations, concept quiz, case study, and step-by-step brand worksheet per stage.
 */
export const brandBuilderData = {
  entryModes: [
    {
      id: 'own-brand',
      title: 'Build My Own Brand',
      subtitle: 'Bring your own business or project idea',
      description:
        'Apply every brand-building stage directly to your own startup concept, campus venture, or product idea, and save your progress at each step.',
    },
    {
      id: 'brand-challenge',
      title: 'Solve a Brand Challenge',
      subtitle: 'Work on a supplied real-world or fictional case',
      description:
        'Pick one of the structured business challenges below and complete the quizzes, case analysis, and step-by-step brand decisions.',
    },
  ],
  challenges: [
    {
      id: 'challenge-kora',
      name: 'Kora Brews (Fictional Specialty Cold-Brew Brand)',
      category: 'Consumer Beverage • Urban Young Professionals',
      brief:
        'Kora Brews makes low-sugar canned cold brew priced 30% higher than mainstream iced coffee. Early buyers love the taste, but first-time shoppers hesitate because the cans look like generic energy drinks.',
    },
    {
      id: 'challenge-verve',
      name: 'VerveDesk (Fictional Student Study-Space App)',
      category: 'Consumer Tech • University Campuses',
      brief:
        'VerveDesk helps students locate quiet power-equipped study spots nearby. Downloads spike during exams, then drop sharply. Students say they forget what makes VerveDesk better than searching Google Maps.',
    },
    {
      id: 'challenge-loom',
      name: 'ThreadCraft Basics (Fictional Everyday Workwear)',
      category: 'D2C Apparel • Early-Career Graduates',
      brief:
        'ThreadCraft offers breathable, wrinkle-resistant shirts for recent graduates starting office or hybrid roles. Currently their copy sounds identical to luxury formalwear brands and misses younger buyers.',
    },
  ],
  stages: [
    {
      id: 'stage-1',
      stepNumber: '01',
      title: 'Audience Tension & Core Insight',
      guidedInstruction:
        'Strong brands begin with a specific frustration, desire, or unmet expectation—not broad demographics like "ages 18–25". Identify the exact moment your target customer feels stuck with existing options.',
      caseStudy: {
        title: 'Case Study: Why "Good for Everyone" Loses Attention',
        scenario:
          'When a campus snack brand changed its message from "Healthy snacks for busy people" to "Zero-crash 4 PM fuel between back-to-back lectures", trial among hostel students rose noticeably—because the message named a specific everyday moment rather than a generic claim.',
        takeaway: 'Specificity signals relevance. If anyone could say your sentence, it is not sharp enough.',
      },
      quiz: {
        question: 'Which audience insight gives a brand team the clearest strategic direction?',
        options: [
          {
            id: 'a',
            text: 'Young urban Indians aged 18–28 who use smartphones daily.',
            correct: false,
            feedback: 'Too broad—this describes tens of millions of people with completely different habits.',
          },
          {
            id: 'b',
            text: 'First-year grads starting office internships who want sharp shirts without daily ironing stress.',
            correct: true,
            feedback: 'Spot on! It captures who they are, the transition moment, and the exact practical tension.',
          },
          {
            id: 'c',
            text: 'People who care about quality and affordability.',
            correct: false,
            feedback: 'Almost every buyer claims to want quality and affordability—it creates zero differentiation.',
          },
        ],
      },
      worksheetPrompts: [
        {
          id: 'targetPerson',
          label: 'Who is the specific primary customer (context + mindset, not just age)?',
          placeholder: 'Example: Final-year students preparing for first corporate internships who want...',
        },
        {
          id: 'coreTension',
          label: 'What specific frustration or gap do they face with current alternatives?',
          placeholder: 'Describe what annoys, slows down, or disappoints them today...',
        },
      ],
    },
    {
      id: 'stage-2',
      stepNumber: '02',
      title: 'Positioning & Value Proposition',
      guidedInstruction:
        'Positioning is the deliberate choice of what your brand stands for in the customer’s mind—and what you willingly give up. Complete a clear contrast: unlike existing options, why does this brand matter?',
      caseStudy: {
        title: 'Case Study: Trade-Offs Create Credibility',
        scenario:
          'Instead of claiming to be both the cheapest and the most premium notebook, an independent stationery brand openly positioned itself as "Thick, fountain-pen-friendly paper built for heavy thinkers—never pocket-priced." Refusing to compete on lowest price made the quality promise believable.',
        takeaway: 'Clear positioning requires a visible trade-off.',
      },
      quiz: {
        question: 'What makes a value proposition strong in Version 1 brand building?',
        options: [
          {
            id: 'a',
            text: 'Listing 12 adjectives like innovative, seamless, best-in-class, and holistic.',
            correct: false,
            feedback: 'Stacked buzzwords blur the main reason a customer should care.',
          },
          {
            id: 'b',
            text: 'Connecting one clear customer benefit to a concrete proof point.',
            correct: true,
            feedback: 'Correct! One sharp promise paired with believable proof is far easier to remember.',
          },
          {
            id: 'c',
            text: 'Copying the market leader’s slogan so customers feel familiar.',
            correct: false,
            feedback: 'Sounding like the leader only reminds buyers to buy the leader.',
          },
        ],
      },
      worksheetPrompts: [
        {
          id: 'valuePromise',
          label: 'Write your one-sentence core promise (For [who], [brand] delivers [key outcome] unlike [alternative]).',
          placeholder: 'For..., our brand delivers... unlike...',
        },
        {
          id: 'proofPoint',
          label: 'What concrete proof or product truth backs up that promise?',
          placeholder: 'Name a tangible feature, ingredient, format, or experience that makes it true...',
        },
      ],
    },
    {
      id: 'stage-3',
      stepNumber: '03',
      title: 'Brand Voice, Personality & Messaging',
      guidedInstruction:
        'Brand voice is how your brand sounds consistently across a website headline, packaging line, or WhatsApp reply. Pick 3 intentional voice traits and define what the brand never sounds like.',
      caseStudy: {
        title: 'Case Study: Consistency Beats Cleverness',
        scenario:
          'A fintech app for college students used formal legal jargon on onboarding screens and meme slang on Instagram. The mismatch lowered trust during sign-up. Aligning both channels around "straight-talking, warm, zero-jargon" voice improved completion.',
        takeaway: 'Voice should bridge every touchpoint without breaking character.',
      },
      quiz: {
        question: 'Why is defining "What we do NOT sound like" useful for brand voice?',
        options: [
          {
            id: 'a',
            text: 'It sets clear boundaries so different writers do not drift into generic corporate or forced slang.',
            correct: true,
            feedback: 'Exactly! Guardrails keep tone consistent across teams and pages.',
          },
          {
            id: 'b',
            text: 'It limits creativity so every post looks identical.',
            correct: false,
            feedback: 'Good guardrails create coherence while leaving plenty of room for creative ideas.',
          },
        ],
      },
      worksheetPrompts: [
        {
          id: 'voiceTraits',
          label: 'List 3 personality/voice traits AND 2 things your brand will never sound like.',
          placeholder: 'Traits: Candid, practical, energetic | Never: Corporate jargon, pushy hype',
        },
        {
          id: 'heroHeadline',
          label: 'Draft one real homepage headline (under 12 words) in that voice.',
          placeholder: 'Write a crisp, memorable headline...',
        },
      ],
    },
    {
      id: 'stage-4',
      stepNumber: '04',
      title: 'Real-World Brand Rollout Story',
      guidedInstruction:
        'Bring it together. How will a first-time buyer discover the brand, understand its value in 10 seconds, and remember it after leaving? Outline one focused launch narrative.',
      caseStudy: {
        title: 'Case Study: First-Impression Coherence',
        scenario:
          'Before running big campaigns, a campus coffee pop-up focused purely on three touchpoints: a clear chalkboard hook, cup sleeve storytelling, and a referral card. Every touchpoint reinforced the exact same core idea.',
        takeaway: 'Coherent small rollouts beat scattered noisy campaigns.',
      },
      quiz: {
        question: 'When reviewing your completed brand brief, what matters most first?',
        options: [
          {
            id: 'a',
            text: 'Whether audience tension, core promise, and headline all point to the same clear idea.',
            correct: true,
            feedback: 'Yes! Strategic coherence across every stage is the goal of Brand Builder V1.',
          },
          {
            id: 'b',
            text: 'Using as many channels as possible on day one.',
            correct: false,
            feedback: 'Spreading thin without clarity wastes effort.',
          },
        ],
      },
      worksheetPrompts: [
        {
          id: 'launchAction',
          label: 'Describe one practical way you would introduce this brand to its first 100 ideal customers.',
          placeholder: 'Where would you reach them first, and what story or experience hooks them?',
        },
      ],
    },
  ],
};

/**
 * Interactive V1 Data for the remaining 5 Toolkit tools so every tool provides genuine learning value.
 */
export const careerCompassTracks = [
  {
    id: 'track-brand',
    title: 'Brand & Marketing Strategy',
    fitFor: 'Learners drawn to consumer psychology, storytelling, positioning, and campaigns.',
    coreSkills: ['Consumer Insight Mining', 'Positioning & Messaging', 'Campaign Critique', 'Go-To-Market'],
    starterAction: 'Try FREAK Brand Builder V1 and complete one Brand Challenge end-to-end.',
  },
  {
    id: 'track-product',
    title: 'Product Management & Tech',
    fitFor: 'Engineering & management students who enjoy bridging user pain points and digital builds.',
    coreSkills: ['Problem Framing', 'User Flows', 'V1 Prioritisation', 'Cross-Team Specs'],
    starterAction: 'Open FREAK Product Playground and map a V1 feature trade-off.',
  },
  {
    id: 'track-strategy',
    title: 'Business Analysis & Operations',
    fitFor: 'Structured thinkers who love dissecting commercial bottlenecks, metrics, and operations.',
    coreSkills: ['Issue Trees', 'Decision Memos', 'Unit Economics Basics', 'AI-Assisted Synthesis'],
    starterAction: 'Complete the FREAK Skill Quiz business reasoning scenarios.',
  },
];

export const productPlaygroundScenarios = [
  {
    id: 'pp-1',
    title: 'Campus Event App: Low Repeat Attendance',
    problem:
      'Students download the campus events app during orientation week, RSVP to two events, and rarely open it again.',
    options: [
      { id: 'dark', label: 'Add dark mode and custom profile avatars', impact: 'Cosmetic polish—does not fix why students forget to return.' },
      { id: 'digest', label: 'Weekly curated "3 things worth going to this week" trigger + calendar add', impact: 'Strong V1 lever—reduces discovery fatigue and builds a weekly habit.' },
      { id: 'social', label: 'Build a full peer-to-peer chat network inside the app', impact: 'High build cost for V1; students already chat on WhatsApp/Instagram.' },
    ],
  },
  {
    id: 'pp-2',
    title: 'First-Year Engineering Peer Study Portal',
    problem:
      'Freshers struggle to find reliable past-paper explanations before mid-semester exams and feel overwhelmed by scattered Drive links.',
    options: [
      { id: 'ai-avatar', label: 'Build a 3D animated tutor avatar', impact: 'Over-engineered before basic content findability works.' },
      { id: 'tag-search', label: 'Subject + topic-tagged verified walkthroughs with difficulty labels', impact: 'High immediate utility—directly solves findability and trust in V1.' },
      { id: 'gamify', label: 'Add global XP leaderboards and badges', impact: 'Secondary engagement mechanic; useless if core notes are hard to find.' },
    ],
  },
];

export const skillQuizQuestions = [
  {
    id: 'sq-1',
    domain: 'Business Reasoning',
    question:
      'A D2C snack brand sees high website traffic from ads, strong add-to-cart clicks, and sharp drop-offs right at checkout. What should the team inspect first?',
    options: [
      { id: 'a', label: 'Increase ad budget to bring more visitors to the homepage', correct: false, note: 'Pouring more traffic into a leaky checkout wastes spend.' },
      { id: 'b', label: 'Inspect unexpected shipping fees, payment failures, or forced account creation at checkout', correct: true, note: 'Correct—checkout drop-offs signal friction or surprise costs late in the funnel.' },
      { id: 'c', label: 'Redesign the brand logo', correct: false, note: 'Users already liked the brand enough to add items to cart.' },
    ],
  },
  {
    id: 'sq-2',
    domain: 'Product Thinking',
    question:
      'When building Version 1 of a student learning tool, what is the smartest reason to leave out complex social collaboration?',
    options: [
      { id: 'a', label: 'Because students dislike working with peers', correct: false, note: 'Students often enjoy community, just not before core workflows work.' },
      { id: 'b', label: 'To ensure core guided learning, clear instructions, and progress saving work reliably first', correct: true, note: 'Correct—V1 succeeds by nailing core value cleanly before layering social complexity.' },
      { id: 'c', label: 'Because social features cannot be built later', correct: false, note: 'Phased roadmaps specifically save optional features for later phases.' },
    ],
  },
  {
    id: 'sq-3',
    domain: 'Problem Solving',
    question:
      'A college club complains "Nobody cares about our workshops." Which follow-up reframes this into an actionable question?',
    options: [
      { id: 'a', label: 'At which step do students drop off: unaware of the event, uninterested in the topic, or clashing timings?', correct: true, note: 'Correct! Breaking a vague complaint into funnel stages reveals fixable causes.' },
      { id: 'b', label: 'Should we print bigger posters?', correct: false, note: 'Jumps to a tactic before diagnosing whether awareness is even the problem.' },
    ],
  },
];

export const aiPlaygroundTemplates = [
  {
    id: 'ai-case',
    title: 'Case Synthesis Prompt Builder',
    weakPrompt: 'Summarize this business case.',
    strongTemplate:
      'Act as a senior strategy reviewer. Read this business situation: [Insert context]. 1) Identify the core commercial tension in 2 sentences. 2) List 3 plausible root causes. 3) Flag what evidence is missing before choosing a fix.',
    whyItWorks: 'Forces structured reasoning and explicitly surfaces missing data instead of generic filler.',
  },
  {
    id: 'ai-critique',
    title: 'Resume Bullet Stress-Tester',
    weakPrompt: 'Make my resume sound professional.',
    strongTemplate:
      'Review these 3 bullet points for a [Target Role] application: [Paste bullets]. Do NOT invent metrics. Point out vague buzzwords, suggest clearer action verbs, and ask me 2 specific questions whose answers would make each bullet stronger.',
    whyItWorks: 'Prevents hallucinated fake achievements while guiding you to surface real context.',
  },
];
