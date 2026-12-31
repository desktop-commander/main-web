/**
 * Copy for /careers4/ and its review-only job pages /careers4/jobs/<id>/
 * (review version 4, Dec. 31, 2026).
 *
 * V4 revises the /careers2/ concept after Lauris's review and follows Janis's
 * writing style guide (Notion, last updated Dec. 30, 2026):
 *   - plain, practical, human language; the team and the work come first
 *   - no "we're no longer just building developer tools" history, no AI mission
 *   - an open application that stays humble (no "pitch us" or "change our velocity")
 *   - concrete role responsibilities and collaboration, without implying that
 *     every engineer must own everything or talk to users
 *   - sentence case headings, en dashes, Oxford comma, verb-led buttons
 *
 * Facts come only from existing approved sources: the founder copy (team of 12
 * entering 2027, product-market fit, the three focus areas), src/data/jobs.json
 * (roles, salary, stock options, location rule, Tally form) and the style
 * guide's product positioning. Do not add facts here that the founders have
 * not given.
 *
 * The job texts below are review-only rewrites. They do NOT change the shared
 * job data: /careers/, /careers2/, /careers3/ and /careers/jobs/<id>/ keep
 * rendering src/data/jobs.json. Employment terms (salary, type, apply URL,
 * active flag) are still read from jobs.json, so the two cannot drift.
 */

export const careers4Meta = {
  title: 'Careers at Desktop Commander',
  description:
    "Join the 12-person team behind Desktop Commander. We're hiring a senior software engineer and a security engineer, remote in Europe.",
};

export const careers4Hero = {
  eyebrow: 'Careers',
  titleLine1: 'Join the team',
  titleLine2: 'behind Desktop Commander',
  lead: "We're a team of 12 building tools that let ChatGPT, Claude, and Cursor work with files, commands, and computers. Now we're hiring two engineers in Europe.",
  primary: 'See open roles',
};

export const careers4Product = {
  eyebrow: 'What we build',
  heading: 'Software that lets AI assistants do real tasks',
  paragraphs: [
    'Desktop Commander lets AI assistants like ChatGPT, Claude, and Cursor read files, run commands, and automate workflows on computers and servers. People ask in plain language, and many connect one assistant to several machines.',
    'People use it to analyze data, build products, automate workflows, and run their businesses.',
  ],
  products: [
    {
      name: 'Desktop Commander MCP',
      text: 'Our open-source MCP server. It gives an AI assistant access to the files and terminal on your computer.',
    },
    {
      name: 'Remote Desktop Commander',
      text: 'Our cloud service for connecting devices, so one assistant can work across your computers and servers.',
    },
  ],
};

export const careers4Team = {
  eyebrow: 'Where we are',
  heading: 'A small team with plenty to build',
  sub: "We've reached product-market fit, and we're growing. Here's what the team is working on next.",
  team: {
    value: '12',
    label: 'people on the team as we enter 2027',
  },
  focus: [
    {
      title: 'Better products',
      text: 'Improving the quality and features of the products people use today.',
    },
    {
      title: 'Products for businesses',
      text: 'Building offerings for business and enterprise teams.',
    },
    {
      title: 'New ideas',
      text: 'Trying out new products alongside the ones we have.',
    },
  ],
};

export const careers4Work = {
  eyebrow: 'How we work',
  heading: 'Clear roles, real ownership',
  sub: 'Every role has its own focus. You own your part of the work and get help from the people around you.',
  points: [
    {
      title: 'A clear area of work',
      text: "Each role below lists what it's responsible for. You'll make the decisions in your area, and you won't need every step defined for you.",
    },
    {
      title: 'Engineers and founders together',
      text: "You'll work closely with other engineers and the founders. They'll share the context and priorities you need to make good calls.",
    },
    {
      title: 'Shared hours, across Europe',
      text: 'Our core team is in Riga, Latvia, and others work remotely. We keep shared Riga business hours, so we hire within two hours of Riga time.',
    },
    {
      title: 'We use what we build',
      text: 'We use Desktop Commander to build our software and run the company. When something in the product is awkward, we notice it too.',
    },
  ],
};

export const careers4Roles = {
  eyebrow: 'Open roles',
  heading: "Roles we're hiring for now",
  sub: 'Both roles are full-time and remote within two hours of Riga time. Both use the same application form.',
  view: 'Read the role',
  terms: {
    heading: 'What both roles offer',
    items: [
      '€4,500–6,500 gross per month, depending on experience',
      'Stock options after the trial period',
      "Remote work from Europe, within two hours of Riga's time zone",
    ],
  },
  emptyHeading: 'No open roles right now',
  emptyText: "We aren't hiring for a specific role at the moment. You can still send an open application.",
};

export const careers4Open = {
  eyebrow: 'Open application',
  heading: "Tell us what you'd bring",
  paragraphs: [
    "The roles above are the ones we're hiring for now. If you could help Desktop Commander in another way, we'd still like to hear from you.",
    "Tell us what you've worked on, what you'd like to do here, and how it would help our users or the team. We can't promise a role, but if it fits what we need, we'll talk.",
  ],
  cta: 'Send an open application',
  formNote: 'Opens our application form in a new tab. It is the same form we use for both roles.',
};

/* --------------------------------------------------------------------------
 * Review-only job texts (V4). Rendered by pages/careers4/jobs/[id].astro.
 * Keyed by the jobs.json id; the page only builds ids that exist there.
 * ------------------------------------------------------------------------ */

export type V4Section = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  groups?: { heading: string; items: string[] }[];
  note?: string;
};

export type V4Job = {
  title: string;
  /** One line for the card on /careers4/ */
  card: string;
  /** Meta description and the lead under the H1 */
  summary: string;
  sections: V4Section[];
  apply: { heading: string; paragraphs: string[]; cta: string };
};

const aboutUs: V4Section = {
  heading: 'About Desktop Commander',
  paragraphs: [
    'Desktop Commander lets AI assistants like ChatGPT, Claude, and Cursor read files, run commands, and automate workflows on computers and servers. Many people connect one assistant to several machines.',
    'We have two products. Desktop Commander MCP is our open-source MCP server, and Remote Desktop Commander is our cloud service for connecting devices.',
  ],
};

const whereWeWork: V4Section = {
  heading: 'Where and how we work',
  paragraphs: [
    "Our core team is in Riga, Latvia, and colleagues work remotely from other countries. We welcome candidates from across Europe, and you don't need to move to Riga.",
    "We work together during Riga business hours. Larger time differences haven't worked well for us, even when people offered to shift their hours. So we hire people in Europe whose local time zone is within two hours of Riga's.",
  ],
};

export const careers4Jobs: Record<string, V4Job> = {
  'senior-fullstack-ai-engineer-2025': {
    title: 'Senior Software Engineer – AI Products & Infrastructure',
    card: 'Build our products and the cloud infrastructure behind them, with TypeScript, Node.js, and PostgreSQL.',
    summary:
      'Build and run the products that let ChatGPT, Claude, and Cursor work on computers and servers. Full-time, remote in Europe, €4,500–6,500 gross per month.',
    sections: [
      {
        ...aboutUs,
        paragraphs: [
          ...(aboutUs.paragraphs ?? []),
          "We're a team of 12 entering 2027, with at least six engineers. We're improving our products, building offerings for businesses, and trying new product ideas.",
        ],
      },
      {
        heading: 'What you could work on',
        paragraphs: ['This is the range of engineering work on the team:'],
        items: [
          'Full-stack TypeScript apps and the product experiences people use',
          'Cloud infrastructure, distributed systems, and PostgreSQL',
          'Cross-platform software that connects AI assistants to computers',
          'MCP servers and integrations with ChatGPT, Claude, and other AI apps',
          'Security, privacy, reliability, and features for business customers',
          'New products and experiments, including native software in Rust',
          'Internal tools and automation',
        ],
        note: "We don't expect you to know all of these. Tell us where you're strongest.",
      },
      {
        heading: 'How you will work',
        paragraphs: [
          "You'll own features and systems in your area, from design to release. Other engineers and the founders give you context and support along the way.",
        ],
        items: [
          'Take a piece of work from an unclear problem to working software',
          'Make technical decisions and explain the trade-offs to the team',
          'Move work forward without needing every step defined for you',
          'Check product data and feedback to see whether a change helped',
          'Review code and share what you learn with the team',
        ],
      },
      {
        heading: 'How we use AI in our engineering',
        paragraphs: [
          'We use AI coding agents and our own products in our daily engineering work. They help us ship faster and spend less time on repetitive tasks.',
          "You'll review what agents produce with the same care as any other code. And you'll help us decide which tools and habits are worth keeping as we grow.",
        ],
      },
      {
        heading: "What we're looking for",
        items: [
          'Experience building and running production software',
          'Depth in at least one area: full-stack, backend, infrastructure, or systems programming',
          'TypeScript, JavaScript, and Node.js, or the ability to learn them quickly',
          'Comfort with unclear problems and the judgment to make good calls on them',
          'Interest in how people use what you build',
          'Hands-on use of AI coding tools, and a critical eye for what they produce',
          'Sound judgment on architecture, security, testing, performance, and maintainability',
          'Clear communication in a distributed team',
        ],
        note: "We care more about what you've built than about matching every line here.",
      },
      {
        heading: 'Valuable but not required',
        items: [
          'MCP, AI agents, LLM integrations, and tool calling',
          'React and PostgreSQL',
          'Google Cloud Platform (GCP)',
          'Distributed systems, real-time communication, and event-driven architecture',
          'Native and cross-platform development with Rust',
          'Security, privacy, observability, and reliability',
          'Developer tools, APIs, SDKs, and open source',
        ],
      },
      whereWeWork,
      {
        heading: 'What we offer',
        items: [
          '€4,500–6,500 gross per month, depending on your experience and expected contribution',
          'Stock options after the trial period',
          'Work with experienced engineers and the founders',
          'Insight into our customers, investors, and company strategy',
          'Room to try new technologies and help shape how we work',
          'Room to take on more responsibility over time',
        ],
      },
    ],
    apply: {
      heading: 'How to apply',
      paragraphs: [
        "Apply through our application form. Tell us what you've built, the problems you've solved, and the work you'd like to do next.",
        "Apply even if you don't match everything above.",
      ],
      cta: 'Apply for this role',
    },
  },

  'security-software-engineer-ai-agents': {
    title: 'Security Software Engineer – AI Agents & Infrastructure',
    card: "Find weak spots in how AI assistants use people's computers and servers, and build the fixes with our engineers.",
    summary:
      "Help keep people's computers, files, and data safe when AI assistants work on them. Full-time, remote in Europe, €4,500–6,500 gross per month.",
    sections: [
      aboutUs,
      {
        heading: 'Why security matters here',
        paragraphs: [
          'Our products give AI assistants access to real files, commands, and servers. So security is part of the product, not an extra.',
          'That access has to stay safe, including when an assistant meets untrusted content, malicious instructions, or a compromised system. And it has to stay safe without making the product painful to use.',
        ],
      },
      {
        heading: 'What you could work on',
        groups: [
          {
            heading: 'Product and agent security',
            items: [
              "Protect users' computers, files, credentials, and sensitive data",
              'Secure how AI assistants work with local and remote machines',
              'Find and fix vulnerabilities in MCP servers, integrations, and execution environments',
              'Defend against prompt injection and unintended agent behavior',
              'Build permissions, access controls, isolation, and safeguards for sensitive actions',
            ],
          },
          {
            heading: 'Infrastructure and practice',
            items: [
              'Secure cloud infrastructure, APIs, authentication, and data storage',
              'Run security reviews, threat modeling, and authorized adversarial testing',
              'Set up vulnerability detection, monitoring, and incident response',
              'Build security features for business customers',
              'Help our engineers write secure software with tools, practices, and automation',
            ],
          },
        ],
        note: "That's the full range of security work here. We don't expect one person to be an expert in all of it.",
      },
      {
        heading: 'How you will work',
        paragraphs: [
          "You'll find problems and help fix them, not only report them. You'll design and build solutions together with our engineers.",
          "You'll also help shape architecture and product decisions where security is involved. We want security to be one of our strengths, not a checklist.",
        ],
      },
      {
        heading: "What we're looking for",
        items: [
          'Curiosity about how things can be broken, and how to defend them',
          'Strong software engineering and security fundamentals',
          'Experience finding, understanding, and fixing vulnerabilities',
          'The ability to turn security research into practical engineering',
          'A solid understanding of security boundaries, authentication, authorization, and data protection',
          'The ability to reason about complex systems and how their parts interact',
          'Initiative, and clear, constructive communication',
          'Interest in AI agents and new technology',
        ],
        note: "You don't need prior AI security experience. We care about how you think and how you approach new problems.",
      },
      {
        heading: 'Valuable but not required',
        items: [
          'Offensive security, penetration testing, vulnerability research, or responsible disclosure',
          'Application, cloud, infrastructure, or endpoint security',
          'Sandboxing, process isolation, or operating system security',
          'Distributed systems, APIs, or secure remote execution',
          'AI agents, MCP, LLM integrations, or prompt injection defenses',
          'TypeScript, Node.js, Rust, or other systems languages',
          'Security automation, supply chain security, or secure development practices',
          'Open-source security contributions, research, or personal projects',
        ],
      },
      whereWeWork,
      {
        heading: 'What we offer',
        items: [
          '€4,500–6,500 gross per month, depending on your experience and expected contribution',
          'Stock options after the trial period',
          'A say in how we approach security across our products, infrastructure, and engineering',
        ],
      },
    ],
    apply: {
      heading: 'How to apply',
      paragraphs: [
        "Apply through our application form. Tell us about vulnerabilities you've found, systems you've secured, or tools you've built.",
        "Tell us what you'd look at first in a product like ours.",
      ],
      cta: 'Apply for this role',
    },
  },
};
