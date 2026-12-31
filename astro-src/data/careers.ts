/**
 * Copy for the careers page redesign, reviewed at /careers2/ (Phase 1, Dec 2026).
 *
 * The wording is the founder-approved messaging (local handoff
 * .local-handoff/careers2/FOUNDER-COPY.md); presentation was refined, the intent
 * and claims were not. Do not add facts here that the founders have not given:
 * no invented benefits, perks, salaries, team photos or numbers.
 *
 * The vacancies themselves are NOT here: they come from src/data/jobs.json,
 * the same data the current /careers/ page and /careers/jobs/<id>/ use.
 */

/**
 * Where unsolicited pitches go (founder decision, Phase 3, Dec 2026): the same
 * Tally form the job pages use for applications (`applyUrl` in jobs.json) and
 * the upcoming role uses for expressions of interest. One form for everything.
 * It replaced the Phase 1 mailto to ll@desktopcommander.app on this page; the
 * current /careers/ page keeps its own "Get in Touch" email for now.
 */
export const APPLY_FORM_URL = 'https://tally.so/r/nplBvB';

export const careersMeta = {
  title: 'Careers at Desktop Commander: help us accelerate the future of work with AI',
  description:
    "Join Desktop Commander, the team of 12 building tools that let people do real work with AI. See our open positions, or pitch us the role you think we're missing.",
};

export const careersHero = {
  eyebrow: 'Careers',
  titleLine1: 'Help us accelerate',
  titleLine2: 'the future of work with AI',
  lead: "At Desktop Commander, we're building tools that allow people to do real work with AI.",
  primary: 'See open positions',
  secondary: 'Pitch us',
};

export const careersMission = {
  eyebrow: 'What we build',
  heading: 'Real work, with the AI people already use',
  paragraphs: [
    'We started with software development, but quickly discovered that it was just the beginning.',
    "We believe AI should be able to work with the tools, information and environments people already use. We're building the technology that makes this possible, and using it ourselves every day.",
  ],
  usesLabel: 'Today, people use Desktop Commander to',
  uses: [
    'conduct research',
    'analyze data',
    'create content',
    'build products',
    'automate workflows',
    'run their businesses',
  ],
  // Positioning note from the founders: not another assistant.
  positioning:
    "Desktop Commander isn't another AI assistant. It makes the assistants people already use capable of real work, whatever the model, the interface or the profession.",
};

export const careersGrowth = {
  eyebrow: 'Where we are',
  heading: "We're entering our next stage of growth",
  sub: "We've reached product-market fit, we're growing, and we're expanding.",
  team: {
    value: '12',
    label: 'people on the team as we enter 2027, with ambitions to grow further',
  },
  focusLabel: 'What we are working on',
  focus: [
    {
      title: 'Better existing products',
      text: 'Improving the quality and capabilities of the products people already rely on.',
    },
    {
      title: 'B2B and enterprise',
      text: 'Expanding into offerings for businesses and enterprise teams.',
    },
    {
      title: 'New products',
      text: 'Exploring entirely new products and product lines.',
    },
  ],
  closing:
    'There is a lot to build, a lot to discover, and plenty of room for people who want to shape what Desktop Commander becomes.',
};

export const careersPitch = {
  eyebrow: 'Open invitation',
  heading: "Don't just apply. Pitch us.",
  paragraphs: [
    "Below you'll find the roles we're actively hiring for today. But don't let that list limit you.",
    "If you believe you could make Desktop Commander a more successful company, we want to hear from you, even if we don't have an open position that matches your profile.",
  ],
  promptsLead: 'Send us your CV, but more importantly, pitch us. Tell us:',
  prompts: [
    'What opportunities do you see?',
    'What would you improve?',
    "What could you bring to our team that we don't have today?",
    'How would you help us move faster, achieve more or become better at what we do?',
  ],
  velocity:
    "We're looking for people who don't simply fill a position, but change the velocity of the company.",
  maybe: 'If your pitch is compelling enough, we might change our hiring plans and create a role for you.',
  cta: 'Send us your pitch',
  formNote: 'Opens our application form (Tally) in a new tab. It is the same form we use for every role.',
};

export const careersPositions = {
  eyebrow: 'Hiring now',
  heading: 'Open positions',
  sub: "Explore the roles we're currently hiring for.",
  view: 'View role and apply',
  emptyHeading: 'No open positions right now',
  emptyText: "We aren't hiring for a specific role at the moment. You can still pitch us.",
};

/** Roles we plan but are not hiring for yet (jobs.json `status: "upcoming"`). */
export const careersUpcoming = {
  eyebrow: 'Coming up',
  heading: 'Upcoming opportunities',
  sub: "Roles we're planning but aren't actively hiring for yet. We welcome expressions of interest now.",
  view: 'Read more and express interest',
};

export const careersFinal = {
  heading: "Don't see your role?",
  sub: 'Tell us what you would build, fix or change at Desktop Commander.',
  cta: 'Pitch us',
  secondary: 'See open positions',
};
