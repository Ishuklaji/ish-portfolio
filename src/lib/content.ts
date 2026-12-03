export const personal = {
  name: "Ish Bandhu Shukla",
  title: "Full Stack Developer",
  tagline: "React.js · Next.js · Node.js · TypeScript · MERN Stack · AI-Powered Applications",
  location: "Berlin, Germany",
  email: "Ishuklaji100@gmail.com",
  phone: "+49 1788313399",
  github: "https://github.com/Ishuklaji",
  githubHandle: "Ishuklaji",
  linkedin: "https://linkedin.com/in/ish-bandhu-shukla-016a34214",
  linkedinHandle: "ish-bandhu-shukla",
  resumeUrl: "/resume.pdf",
  avatarUrl: "/avatar.png",
  summary:
    "Full Stack Developer with 3+ years of experience turning ideas into production-ready web applications. Skilled across the modern JavaScript ecosystem — React.js, Next.js, Node.js, TypeScript, and MongoDB — with hands-on experience designing RESTful APIs, real-time features, and AI-powered products from concept to deployment. Proven track record of delivering measurable results in fintech and enterprise SaaS environments, working effectively both in Agile teams and independently. A fast learner who takes ownership, communicates clearly, and enjoys solving real problems with clean, scalable code. Based in Berlin — eligible to work immediately, no sponsorship required.",
  aboutBio:
    "I trained as an electronics engineer before moving fully into software, building my foundation through an intensive full-stack bootcamp and then growing through freelance projects and contract roles. At VFPL Capital I built an enterprise SaaS platform and a fintech product from scratch, and since late 2024 I've worked independently, shipping three production applications end to end — from schema and API design through to deployment, including AI-powered features and real-time systems. I recently completed my Master's in International Management in Berlin, which shapes how I build: not just writing code, but understanding the business and the users behind it. I'm based in Berlin and eligible to work in Germany immediately. Outside of work you'll usually find me reading, travelling, at the gym, or tinkering with side projects.",
};

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Independent Developer (Self-Employed)",
    period: "Nov 2024 - Present",
    points: [
      "Shipped three production applications end to end, from schema and API design through to deployment.",
      "Engineered full stacks in Next.js, React, TypeScript, Node.js, Express.js, PostgreSQL, MongoDB, Socket.io and Prisma ORM.",
      "Integrated Vercel AI SDK, Clerk Auth, Supabase, Stream SDK and Arcjet; shipped to production on Vercel with GitHub CI/CD.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "VFPL Capital Pvt. Ltd.",
    period: "Sept 2023 - Oct 2024",
    points: [
      "Built CorpVue (enterprise SaaS) and Finconic (fintech) from scratch — 5+ modules covering multi-role dashboards, document management, loan and investment workflows — using Next.js, Node.js and MongoDB.",
      "Engineered 15+ RESTful API endpoints with JWT authentication, RBAC and MongoDB aggregation pipelines; deployed and maintained services on AWS (EC2, S3).",
      "Improved frontend load performance across 5+ modules through route-level code-splitting, lazy loading of heavy components and migrating the build to Vite.",
      "Reviewed pull requests on owned modules and worked with product and design across 12+ Agile/Scrum sprints.",
    ],
  },
  {
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    period: "July - Aug 2023",
    points: [
      "Delivered 3 client applications end to end in Next.js, Node.js, MongoDB and RESTful APIs — requirements through to deployment.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "FinvestFX (Contract)",
    period: "April - June 2023",
    points: [
      "Created 10+ reusable React.js components and 8 Node.js REST endpoints; automated build and release with GitHub Actions, replacing the manual deployment process.",
    ],
  },
  {
    role: "Associate Full Stack Engineer",
    company: "Political Data Inc. (Contract)",
    period: "Feb - April 2023",
    points: [
      "Maintained 6 React.js and Node.js modules and resolved 30+ production bugs across the application.",
    ],
  },
  {
    role: "Full Stack Development Intern",
    company: "Masai School",
    period: "Mar - Dec 2022",
    points: [
      "900+ hours of training in React.js, Node.js, MongoDB, PostgreSQL and RESTful APIs; built and deployed 12+ applications.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "DRDO",
    period: "Dec 2021 - Jan 2022",
    points: [
      "Designed and produced frontend prototypes for 3 government applications; conducted UI/UX testing across 5+ modules, documented 20+ SDLC processes, and worked with senior engineers to meet technical requirements.",
    ],
  },
] as const;

export const education = [
  {
    school: "IU International University of Applied Sciences, Berlin",
    degree: "Master's in International Management",
    period: "Oct 2024 - Mar 2026",
  },
  {
    school: "JSS Academy of Technical Education, Noida",
    degree: "B.Tech, Electronics & Communication Engineering",
    period: "Aug 2018 - Jul 2022",
  },
] as const;

export const skills = {
  groups: [
    {
      title: "Frontend",
      items: [
        "React.js",
        "Next.js",
        "JavaScript (ES6+)",
        "TypeScript",
        "Redux",
        "Context API",
        "HTML5",
        "CSS3",
        "Vite",
        "Webpack",
      ],
    },
    {
      title: "UI & Styling",
      items: ["Tailwind CSS", "Material UI", "Chakra UI", "Bootstrap", "shadcn/ui", "Framer Motion"],
    },
    {
      title: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "Socket.io",
        "JWT Auth",
        "RBAC",
        "Prisma ORM",
        "Microservices",
      ],
    },
    {
      title: "AI & Agentic",
      items: [
        "Vercel AI SDK",
        "Agentic Workflows",
        "LLM Integration",
        "Prompt Engineering",
        "Generative AI",
      ],
    },
    {
      title: "Database",
      items: ["MongoDB", "Mongoose ODM", "PostgreSQL", "Neon DB", "Supabase"],
    },
    {
      title: "Auth & Realtime",
      items: ["Clerk Auth", "Stream SDK", "Socket.io", "WebSockets"],
    },
    {
      title: "Cloud & DevOps",
      items: ["AWS (EC2, S3)", "Azure", "Vercel", "Docker", "GitHub Actions", "CI/CD", "Git"],
    },
    {
      title: "Testing & Tools",
      items: ["Jest", "TDD", "Postman", "JIRA", "VS Code"],
    },
  ],
  languages: [
    { name: "English", level: "Bilingual" },
    { name: "Hindi", level: "Native" },
    { name: "German", level: "A2 - working toward B1" },
  ],
} as const;

export const projects = [
  {
    name: "Forgey",
    tagline: "Agentic AI app builder",
    description:
      "Describe what you want and AI generates and deploys a full-stack application autonomously — handling code generation, live preview, and end-to-end deployment.",
    tech: ["Next.js", "TypeScript", "Prisma ORM", "PostgreSQL", "Neon DB", "Vercel AI SDK", "shadcn/ui", "Clerk Auth"],
    github: "https://github.com/Ishuklaji/forgey",
    live: "https://forgey.vercel.app",
    image: "/projects/forgey.png" as string | null,
  },
  {
    name: "Prepty",
    tagline: "AI interview prep platform",
    description:
      "Schedule mock interviews as interviewer or interviewee, receive AI-generated role-specific questions, and get detailed post-session performance feedback.",
    tech: ["Next.js", "Supabase", "Clerk Auth", "Stream SDK", "shadcn/ui", "Arcjet", "TypeScript", "Vercel"],
    github: "https://github.com/Ishuklaji/prepty",
    live: "https://prepty.vercel.app",
    image: "/projects/prepty.png",
  },
  {
    name: "La Charla",
    tagline: "Real-time chat application",
    description:
      "A real-time chat app with one-to-one messaging, custom friend groups, live notifications, and user search — built on a Socket.io-powered backend.",
    tech: ["React", "Chakra UI", "Node.js", "Express.js", "MongoDB", "Socket.io", "JWT Auth"],
    github: "https://github.com/Ishuklaji/MyChat",
    live: "https://lacharla.vercel.app",
    image: "/projects/mychat.png",
  },
  {
    name: "RateDrop",
    tagline: "Price-drop alert platform",
    description:
      "Paste any product URL and RateDrop tracks its price, re-checks it daily on a schedule, and emails you the moment it drops — with a full price-history chart per product.",
    tech: ["Next.js", "Supabase", "Firecrawl", "Resend", "Tailwind CSS", "shadcn/ui", "Vercel Cron"],
    github: "https://github.com/Ishuklaji/ratedrop",
    live: "https://getratedrop.vercel.app",
    image: "/projects/ratedrop-cropped.webp",
  },
] as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;
