// ============================================================
// EDIT THIS FILE to personalize your portfolio.
// Every section of the site reads its content from here.
// ============================================================

export const personal = {
  name: "Aaditya Sharma",
  firstName: "Aaditya",
  roles: ["Full-Stack Developer", "GenAI / ML Engineer", "Backend Developer", "Problem Solver"],
  tagline:
    "I build fast, interactive web experiences and AI-powered systems — from pixel-perfect interfaces to RAG pipelines and robust backend APIs.",
  email: "aadityasharma00445@gmail.com",
  location: "Noida, India",
  resumeUrl: "/Aaditya_Sharma_Resume.pdf",
  about: [
    "Hi! I'm Aaditya, a Software Engineer Trainee at Hestabit Technologies and a Computer Science undergrad at Dr. A.P.J. Abdul Kalam Technical University (Class of 2026). I work across the stack — Node.js, Express and React on the web side, and FastAPI-powered ML and GenAI systems on the AI side.",
    "I've built end-to-end ML pipelines, enterprise RAG systems (text, image and NL-to-SQL), and full-stack products like an AI medical report summarizer and a plain-English analytics platform. I'm a TCS CodeVita Season 12 rank holder and AWS Academy Cloud Foundations certified.",
  ],
  stats: [
    { value: "6+", label: "Projects Built" },
    { value: "20+", label: "Technologies Used" },
    { value: "2", label: "Companies Worked At" },
  ],
};

export const socials = {
  github: "https://github.com/aadityasharmax",
  linkedin: "https://linkedin.com/in/aaditya-sharma-z1",
};

export const skills = [
  { name: "Python", icon: "SiPython", color: "#3776ab" },
  { name: "JavaScript", icon: "SiJavascript", color: "#f7df1e" },
  { name: "C++", icon: "SiCplusplus", color: "#00599c" },
  { name: "React", icon: "SiReact", color: "#61dafb" },
  { name: "Redux", icon: "SiRedux", color: "#764abc" },
  { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
  { name: "Node.js", icon: "SiNodedotjs", color: "#339933" },
  { name: "Express", icon: "SiExpress", color: "#ffffff" },
  { name: "FastAPI", icon: "SiFastapi", color: "#009688" },
  { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#38bdf8" },
  { name: "MongoDB", icon: "SiMongodb", color: "#47a248" },
  { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169e1" },
  { name: "LangChain", icon: "SiLangchain", color: "#ffffff" },
  { name: "Docker", icon: "SiDocker", color: "#2496ed" },
  { name: "Git", icon: "SiGit", color: "#f05032" },
  { name: "Postman", icon: "SiPostman", color: "#ff6c37" },
];

export const projects = [
  {
    title: "MediLens",
    description:
      "AI-powered medical report summarizer that extracts clinical entities from uploaded reports and generates patient-friendly summaries using a scispaCy NER pipeline with a Groq-hosted LLM. Hybrid backend: Node.js/Express for auth (Firebase), uploads (Cloudinary) and persistence (PostgreSQL + Prisma), talking to a Python FastAPI microservice for ML inference.",
    tags: ["Node.js", "Express", "FastAPI", "PostgreSQL", "Prisma", "scispaCy", "Groq"],
    gradient: "from-cyan-500 to-blue-600",
    emoji: "🩺",
    liveUrl: "#",
    repoUrl: "https://github.com/aadityasharmax/MediLens",
  },
  {
    title: "DataLens",
    description:
      "AI analytics platform that lets users query enterprise data warehouses (Snowflake, Databricks, Redshift) in plain English. A LangChain ReAct agent handles intent classification, NL-to-SQL generation with safety checks and retry logic, and Plotly chart generation — backed by a FastAPI server with JWT auth and a React/Vite frontend, with query delivery into Slack.",
    tags: ["Python", "FastAPI", "LangChain", "React", "Snowflake", "Databricks", "Plotly"],
    gradient: "from-purple-500 to-pink-600",
    emoji: "📊",
    liveUrl: "#",
    repoUrl: "https://github.com/aadityasharmax",
  },
  {
    title: "Feasty",
    description:
      "Full-stack food ordering application with menu browsing, order placement and live order status tracking. Designed the MongoDB schema and REST APIs for authentication, order management and menu updates.",
    tags: ["React", "Redux", "Node.js", "Express", "MongoDB"],
    gradient: "from-emerald-500 to-cyan-600",
    emoji: "🍔",
    liveUrl: "#",
    repoUrl: "https://github.com/aadityasharmax/Feasty",
  },
];

export const experience = [
  {
    title: "Software Engineer Trainee",
    company: "Hestabit Technologies · Noida",
    period: "Feb 2026 — Present",
    description:
      "Intensive engineering program spanning full-stack development (Node.js, Express, MongoDB, Next.js, Tailwind CSS) and DevOps — Dockerized multi-container deployments with NGINX reverse proxy, load balancing and HTTPS. Built end-to-end ML pipelines and an enterprise GenAI system combining text RAG, image RAG (CLIP, OCR) and NL-to-SQL with hybrid retrieval and reranking.",
  },
  {
    title: "Software Development Intern",
    company: "Remote Resource · Noida",
    period: "Jul 2025 — Sep 2025",
    description:
      "Developed and integrated RESTful APIs for a client reselling platform — user registration, login, password reset, and product listing, update and deletion — with a focus on API security. Improved multi-email communication flows for a better user experience.",
  },
  {
    title: "B.Tech, Computer Science & Engineering",
    company: "Dr. A.P.J. Abdul Kalam Technical University",
    period: "2022 — 2026",
    description:
      "Pursuing a Bachelor of Technology in Computer Science and Engineering. TCS CodeVita Season 12 rank holder · Deloitte Job Simulation · AWS Academy Cloud Foundations.",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
