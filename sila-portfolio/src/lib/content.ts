// src/lib/content.ts

export const projects = [
  {
    name: "Simplif.ai",
    timeframe: "Feb 2025 – Mar 2025",
    tech: ["React", "JavaScript", "Chrome Ext API", "Web Speech API"],
    desc: [
      "Chrome extension improving accessibility with Dark Mode, TTS, and OpenDyslexic.",
      "Saved user settings and provided real-time voice output via Web Speech API.",
    ],
    href: undefined,
  },
  {
    name: "CoCo Fresh Tea & Juice Website",
    timeframe: "Sep 2024 – Present",
    tech: ["React", "Next.js", "SQL", "Tailwind", "Vercel"],
    desc: [
      "Responsive site with 'Build Your Drink' visualization and an interactive store locator.",
      "Connected REST APIs, validated input, and deployed on Vercel for scale/perf.",
    ],
    href: undefined,
  },
  {
    name: "Budget Plant App",
    timeframe: "Nov 2024 – Jan 2025",
    tech: ["React Native", "JavaScript", "Firebase", "Git"],
    desc: [
      "Track spending/savings with reusable components for history logs and pop-ups.",
      "Integrated Firebase Auth and GitHub OAuth; tested for cross-device UX.",
    ],
    href: undefined,
  },
];

export const experience = [
  {
    role: "Full-Stack Software Developer",
    org: "The Foundation of the Energy Collective (FEC)",
    place: "Calgary, AB",
    timeframe: "May 2025 – Aug 2025",
    bullets: [
      "Built product pages and a shopping cart with Next.js, React and TypeScript.",
      "Built an admin panel with Keycloak login and user roles.",
      "Set up the product database with PostgreSQL and Prisma ORM.",
      "Worked with about 7 developers using GitHub branches and pull requests.",
    ],
  },
  {
    role: "Web Developer (Volunteer)",
    org: "BIOCCM (bioccms.ca)",
    place: "Calgary, AB",
    timeframe: "Apr 2025 – Nov 2025",
    bullets: [
      "Redesigned and modernized layouts, color systems, and visuals.",
      "Built responsive components and improved performance with best-practice UX.",
    ],
  },
  {
    role: "Softgoods Department Lead (Full-Time)",
    org: "Sporting Life",
    place: "Calgary, AB",
    timeframe: "Oct 2025 – Present",
    bullets: [
      "Promoted from Sales Associate (Oct 2025) to Softgoods Department Lead (Jul 2026).",
      "Lead the Softgoods department under the store manager, and run it when the manager is away.",
      "Plan daily tasks and floor set-up, and train new team members on products and store processes.",
      "Help customers and solve their problems in a fast-paced store while managing several priorities.",
    ],
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["C#", "Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML/CSS"],
  Frameworks: [".NET", "React", "React Native", "Next.js", "Node.js", "FastAPI", "JUnit", "Tailwind CSS", "Android Studio"],
  "Dev Tools": ["Git", "GitHub", "Firebase", "Google Cloud", "VS Code", "Docker", "Postman", "Figma", "Jira"],
  "Auth & Security": ["Firebase Auth", "Keycloak", "reCAPTCHA", "Honeypot"],
  "Cloud/Hosting": ["Vercel", "Oracle"],
  Database: ["PostgreSQL", "MongoDB"],
};
