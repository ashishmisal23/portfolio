export const personalInfo = {
  name: "Ashish Misal",
  role: "Software Engineer | React.js | React Native | Node.js | MERN Stack",
  tagline:
    "Software Engineer with 2+ years of experience building scalable web and mobile applications with React.js, React Native, Angular, Node.js, and TypeScript.",
  location: "Pune, Maharashtra, India",
  email: "ashishmisal23@gmail.com",
  phone: "+91 9689642096",
  linkedin: "https://www.linkedin.com/in/ashishmisal/",
  github: "https://github.com/ashishmisal23",
  twitter: "https://x.com/theRealAshish",
  instagram: "https://www.instagram.com/ashish_misal_codes/",
  website: "https://portfolio-ashishmisal.vercel.app/",
  resume: "/Ashish_Misal_Full_Stack_2_Year_Resume.pdf",
};

export const summary = `Software Engineer with 2+ years of experience developing scalable web and mobile applications using JavaScript, TypeScript, React.js, Angular, React Native, Node.js, Express.js, and MongoDB. Experienced in building RESTful APIs, authentication systems, microservices, real-time applications, Redis caching, Kafka, Docker, and CI/CD. Strong problem-solving skills with a focus on performance optimization, scalable architecture, and production-ready application development.`;

export const skills = {
  programming: [
    "JavaScript (ES6+)",
    "TypeScript",
    "SQL"],
  frontend: [
    "React.js",
    "Angular",
    "Next.js",
    "React Native",
    "Redux Toolkit",
    "Vue.js",
    "HTML5",
    "CSS3",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "GraphQL",
    "JWT Authentication",
    "OAuth",
    "Socket.io",
    "WebSockets",
  ],
  databases: [
    "MongoDB",
    "Mongoose",
    "PostgreSQL",
    "Redis"
  ],
  architecture: [
    "Microservices",
    "Event-Driven Architecture",
    "Apache Kafka",
    "MVC Architecture",
  ],
  cloudAndDevOps: [
    "Docker",
    "GitHub Actions",
    "CI/CD",
    "Google Cloud Platform (GCP)",
    "AWS",
  ],
  tools: [
    "Git",
    "GitHub",
    "GitLab",
    "Bitbucket",
    "Jira",
    "Postman"
  ],
};

export const experience = [
  {
    company: "Suma Soft Pvt. Ltd.",
    role: "Software Engineer",
    duration: "May 2024 – May 2026",
    location: "Pune, Maharashtra, India",
    responsibilities: [
      "Developed scalable web and mobile applications using React.js, Angular, React Native, Node.js, Express.js, TypeScript, and MongoDB.",
      "Developed reusable Angular components, services, forms, and REST API integrations using TypeScript.",
      "Designed and developed backend services using Node.js, Express.js, TypeScript, and MongoDB for production web and mobile applications.",
      "Developed and integrated 25+ RESTful APIs supporting authentication, user management, payments, notifications, and core business workflows.",
      "Implemented secure authentication and authorization using JWT, role-based access control (RBAC), OTP verification, and Google OAuth.",
      "Implemented real-time communication and notification features using Socket.io and WebSockets.",
    ],
  },
];

export const education = [
  {
    institution: "Dr. Babasaheb Ambedkar Technological University, Maharashtra",
    degree: "B.Tech",
    field: "Computer Science Engineering",
    duration: "2023",
  },
  {
    institution: "Maharashtra State Board of Technical Education, Mumbai",
    degree: "Diploma",
    field: "Computer Engineering",
    duration: "2020",
  },
];

export const certifications = [
  "MERN Stack Developer — ITPreneur, Pune",
  "Core Java — Naresh IT, Hyderabad",
  "Oracle 11g — Naresh IT, Hyderabad",
];

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  category: string;
  description: string;
  highlights: string[];
  url: string;
  ctaLabel: string;
  featured: boolean;
  recognition?: string;
  date?: string;
  location?: string;
  image?: string;
  publicationDate?: string;
}

export const achievements: Achievement[] = [
  {
    id: "times-square-topmate-2025",
    title: "Featured on Times Square Billboard, New York City",
    organization: "Topmate",
    category: "International Recognition",
    recognition: "Topmate Q1 Game Changer 2025",
    date: "2025-04-09",
    location: "Times Square, New York City, USA",
    description: "Featured on the Times Square Billboard as one of Topmate's Q1 Game Changers, recognizing my journey in mentorship, knowledge sharing, and developer guidance.",
    highlights: ["Times Square Billboard Feature", "Topmate Q1 Game Changer 2025", "International Recognition"],
    url: "https://www.linkedin.com/posts/ashishmisal_timessquare-topmate-mentorship-activity-7320280241132740608-E9BK/",
    ctaLabel: "View Times Square Achievement",
    featured: true,
  },
  {
    id: "favikon-javascript-rank-1",
    title: "Ranked #1 JavaScript Creator in India",
    organization: "Favikon",
    category: "Creator Recognition",
    recognition: "#1 JavaScript Creator in India · #115 in India's Top 200 LinkedIn Creators",
    description: "Recognized by Favikon as the #1 JavaScript Creator in India while securing the #115 position in India's Top 200 LinkedIn Creators list.",
    highlights: ["#1 JavaScript Creator in India", "#115 in India's Top 200 LinkedIn Creators", "Recognized by Favikon"],
    url: "https://www.linkedin.com/posts/ashishmisal_favikon-linkedincreators-favikon-activity-7274985044530601984-Yg2Y/",
    ctaLabel: "View Achievement on LinkedIn",
    featured: true,
  },
  {
    id: "favikon-top-97",
    title: "Ranked #97 in India's Top 200 LinkedIn Creators",
    organization: "Favikon",
    category: "Creator Recognition",
    recognition: "#97 overall · #2 JavaScript Creators in India",
    description: "Recognized by Favikon among India's Top 200 LinkedIn Creators, ranking #97 overall and #2 among JavaScript creators in India.",
    highlights: ["Top 100 LinkedIn Creators in India", "#2 JavaScript Creator in India", "Recognized by Favikon"],
    url: "https://www.linkedin.com/posts/ashishmisal_linkedincreators-javascript-toplinkedincreators-activity-7318459763804004352-JsOE/",
    ctaLabel: "View Achievement on LinkedIn",
    featured: true,
  },
];

export const professionalMetrics = [
  { title: "2+ Years", label: "Professional Experience", description: "Experience developing web applications, mobile applications, and backend services." },
  { title: "25+", label: "RESTful APIs", description: "Developed and integrated APIs supporting authentication, user management, payments, notifications, and core business workflows." },
  { title: "10,000+", label: "Platform Users Supported", description: "Contributed to backend services for the Ejobify job portal and e-learning platform supporting 10,000+ users." },
];

export const engineeringStrength = {
  title: "Full-Stack Development",
  description: "Hands-on experience across frontend, mobile, backend, databases, authentication, payments, and real-time systems.",
};

export interface LearningResource {
  id: string;
  title: string;
  description: string;
  category: string;
  platform: "Topmate";
  url: string;
  coverImage?: string;
  thumbnail?: string;
  topics?: string[];
  learningOutcomes?: string[];
  rating?: number;
  reviewCount?: number;
  ctaLabel: string;
  featured?: boolean;
}

export const learningResources: LearningResource[] = [
  {
    id: "ai-agents-full-stack",
    title: "AI Agents for Full-Stack Developers - From Prompt Engineering to Production",
    description: "A practical resource for full-stack developers covering AI agents, prompt and context engineering, MCP, RAG, agentic workflows, and production-ready AI development.",
    category: "Artificial Intelligence",
    platform: "Topmate",
    url: "https://topmate.io/ashishmisal/2483511",
    topics: ["AI agents", "Prompt engineering", "Context engineering", "MCP", "RAG"],
    ctaLabel: "Get Access",
    featured: true,
  },
  {
    id: "dsa-ultimate-guide",
    title: "DSA Ultimate Guide",
    description: "A structured resource with a 30-day roadmap, DSA master guide, cheat sheet, and 50 selected coding problems to build fundamentals and problem-solving patterns.",
    category: "Data Structures & Algorithms",
    platform: "Topmate",
    url: "https://topmate.io/ashishmisal/2261999",
    topics: ["30-day roadmap", "DSA fundamentals", "Problem-solving patterns", "50 coding problems"],
    ctaLabel: "Explore DSA Handbook",
    featured: true,
  },
  {
    id: "complete-mern-stack-handbook",
    title: "Complete MERN Stack Handbook",
    description: "A step-by-step MERN resource with interview Q&As, frontend machine-coding solutions, code snippets, system design patterns, and project ideas.",
    category: "Full-Stack Development",
    platform: "Topmate",
    url: "https://topmate.io/ashishmisal/1525768",
    topics: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "System design"],
    rating: 4.8,
    reviewCount: 10,
    ctaLabel: "Explore MERN Stack Handbook",
    featured: true,
  },
];

export const articles = [
  {
    title: "Medium Articles",
    description:
      "Technical articles and tutorials covering JavaScript, React.js, React Native, MERN stack development, and software engineering.",
    link: "https://ashishmisal.medium.com/",
    type: "Blog",
  },
  {
    title: "LinkedIn Profile",
    description:
      "Professional updates and technical content about web development, mobile development, coding interviews, and software engineering.",
    link: "https://www.linkedin.com/in/ashishmisal/",
    type: "Profile",
  },
  {
    title: "GitHub Repositories",
    description:
      "Explore my public repositories and projects involving web development, mobile applications, and JavaScript technologies.",
    link: "https://github.com/ashishmisal23",
    type: "Code",
  },
  {
    title: "Instagram — Ashish Misal Codes",
    description:
      "Programming content, coding tips, developer resources, and software development insights.",
    link: "https://www.instagram.com/ashish_misal_codes/",
    type: "Social",
  },
];

export const projects = [
  {
    title: "AI-powered Meat Grading Platform",
    description:
      "An AI-powered meat grading platform consisting of a mobile application for field inspections and web applications for quality assessment, reporting, and operational management.",
    techStack: [
      "React Native",
      "React.js",
      "Angular",
      "Ruby on Rails",
      "TensorFlow",
      "WebRTC",
    ],
    highlights: [
      "Developed a React Native application for field inspectors to capture meat images and perform quality assessments using TensorFlow-based computer vision models.",
      "Implemented meat grading workflows, image analysis, inspection tracking, and quality assessment.",
      "Developed responsive web dashboards for grading results, inspection records, quality reports, and operational activities.",
      "Integrated React Native WebRTC for real-time video communication between field operators, inspectors, and quality assurance teams.",
      "Developed and integrated Ruby on Rails backend services for image processing, grading analysis, user management, inspection workflows, and report generation.",
      "Integrated frontend and mobile applications with RESTful APIs and optimized workflows for performance and reliability.",
    ],
    github: "",
    live: "",
  },
  {
    title: "Ejobify Job Portal & E-Learning Platform",
    description:
      "A production-grade job portal and e-learning platform featuring secure authentication, subscription management, real-time notifications, and scalable backend services.",
    techStack: [
      "React Native",
      "Socket.io",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Razorpay",
    ],
    highlights: [
      "Designed and developed backend services and RESTful APIs for authentication, job management, course enrollment, subscriptions, user profiles, and content management supporting 10,000+ users.",
      "Implemented JWT authentication, Google Sign-In, OTP verification, and role-based access control.",
      "Integrated Razorpay payment processing, subscription workflows, and webhook handling.",
      "Built real-time notifications and user engagement features using Socket.io.",
      "Optimized MongoDB performance using schema design, indexing, aggregation pipelines, and Redis caching.",
      "Integrated the React Native mobile application with backend APIs for job search, course enrollment, and subscriptions.",
    ],
    github: "",
    live: "",
  },
  {
    title: "Ride Booking Platform",
    description:
      "A real-time ride-booking platform with customer, driver, and admin modules for ride management, live tracking, payments, and operational analytics.",
    techStack: [
      "Angular",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "Google Maps API",
      "Razorpay",
    ],
    highlights: [
      "Developed responsive web modules using Angular, TypeScript, reusable components, services, and reactive forms.",
      "Integrated REST APIs for ride booking, trip management, driver allocation, customer management, and admin operations.",
      "Integrated Google Maps APIs for real-time location tracking, route optimization, pickup/drop selection, and distance calculation.",
      "Built real-time ride tracking, booking status updates, and driver notifications using Socket.io.",
      "Integrated Razorpay payment processing and optimized MongoDB queries, indexing, and backend performance.",
    ],
    github: "",
    live: "",
  },
  {
    title: "News Platform",
    description:
      "A MERN stack content management platform for creating, managing, publishing, and moderating news articles with role-based access control and dynamic content workflows.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Developed a responsive React.js frontend using reusable components, React Hooks, Context API, and modular UI architecture.",
      "Designed RESTful APIs for article creation, editing, publishing, user management, authentication, and content moderation.",
      "Implemented role-based access control for administrators, editors, and end users.",
      "Built search, filtering, categorization, and dynamic content workflows.",
      "Optimized MongoDB schemas, queries, and API responses for maintainability and scalability.",
    ],
    github: "https://github.com/ashishmisal23/News-App",
    live: "https://newsapp-ashishmisal.vercel.app/",
  },
  // {
  //   title: "Arjun Tech Solutions",
  //   description: "A responsive and SEO-optimized business website built to enhance brand visibility, showcase services, and drive lead generation with a clean, conversion-focused UI.",
  //   techStack: ["React.js", "CSS", "Google Sheets API"],
  //   github: "https://github.com/ashishmisal23/Arjun-Tech",
  //   live: "https://www.arjuntech.in/",
  // },
  // {
  //   title: "Covid Vaccine Tracker",
  //   description: "A real-time COVID-19 vaccine tracking dashboard that visualizes global vaccination statistics through interactive charts and country-wise insights, helping users monitor vaccination progress worldwide.",
  //   techStack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  //   github: "https://github.com/ashishmisal23/COVID-VACCINE-TRACKER",
  //   live: "https://covid-tracker-ashishmisal.vercel.app/",
  // },

  // {
  //   title: "GitHub Buddy",
  //   description: "A developer utility application that allows users to search GitHub profiles, explore repositories, and view profile details with a clean UI and debounced search to optimize API usage.",
  //   techStack: ["React", "GitHub API", "JavaScript"],
  //   github: "https://github.com/ashishmisal23/GitHub-Buddy",
  //   live: "https://githubbuddy-ashishmisal.vercel.app/",
  // },
  // {
  //   title: "Brand Homepage",
  //   description: "A modern, responsive brand landing page designed to highlight products and services with fast performance, clean layout, and optimized user experience.",
  //   techStack: ["React.js", "Vite.js", "JavaScript"],
  //   github: "https://github.com/ashishmisal23/Brand-Homepage",
  //   live: "https://brand-homepage-ashishmisal.vercel.app/",
  // },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Community", href: "#community" },
  { label: "LinkedIn", href: "#linkedin" },
  { label: "Resources", href: "#resources" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const brandStatement = "Building Software. Sharing Knowledge. Growing Together.";

export const newsletter = {
  name: "The AI-Powered Developer",
  tagline: "Full-Stack Engineering, AI Agents & Career Growth.",
  url: "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7543923009502253058",
};

export const communities = [
  {
    name: "Off Campus Jobs",
    platform: "LinkedIn community",
    description: "Job opportunities, walk-ins, and career resources for freshers and experienced professionals.",
    url: "https://www.linkedin.com/company/off-campus-jobs/",
    metric: "10,383 followers",
    verified: "Public LinkedIn page · 2026-12-30",
    icon: "linkedin",
  },
  {
    name: "Software Devs 👨‍💻",
    platform: "WhatsApp channel",
    description: "A channel for sharing developer resources and connecting with the software development community.",
    url: "https://whatsapp.com/channel/0029VasCWHy6GcG8NAVVpj2j",
    metric: "9.5K followers",
    verified: "Public WhatsApp channel · 2026-12-30",
    icon: "message",
  },
  {
    name: "SOFTWARE DEV & JOBS",
    platform: "Telegram channel",
    description: "A hub for developers, tech enthusiasts, and IT professionals to learn and grow.",
    url: "https://t.me/software_dev_Ashish",
    metric: "3,571 subscribers",
    verified: "Public Telegram preview · 2026-12-30",
    icon: "send",
  },
];

export const milestones = [
  {
    title: "Ranked #1 JavaScript Creator in India",
    category: "Creator Recognition",
    description: "Recognized by Favikon as the #1 JavaScript Creator in India and ranked #115 in India's Top 200 LinkedIn Creators list.",
    url: "https://www.linkedin.com/posts/ashishmisal_favikon-linkedincreators-favikon-activity-7274985044530601984-Yg2Y/",
  },
  {
    title: "Featured on Times Square Billboard",
    category: "International Recognition",
    date: "2025-04-09",
    description: "Featured on the Times Square Billboard in New York City on April 9, 2025, as one of Topmate's Q1 Game Changers.",
    url: "https://www.linkedin.com/posts/ashishmisal_timessquare-topmate-mentorship-activity-7320280241132740608-E9BK/",
  },
  {
    title: "Ranked #97 in India's Top 200 LinkedIn Creators",
    category: "Creator Recognition",
    description: "Recognized by Favikon with the #97 position in India's Top 200 LinkedIn Creators list and ranked #2 among JavaScript creators in India.",
    url: "https://www.linkedin.com/posts/ashishmisal_linkedincreators-javascript-toplinkedincreators-activity-7318459763804004352-JsOE/",
  },
  {
    title: "The AI-Powered Developer",
    category: "Technical Content",
    description: "Started a LinkedIn newsletter focused on full-stack engineering, AI agents, and career growth.",
    url: newsletter.url,
  },
];
