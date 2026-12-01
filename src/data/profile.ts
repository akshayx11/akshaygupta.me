export interface ProjectDoc {
  slug: string;
  fileName: string;
  kicker: string;
  title: string;
  summary: string;
  impact: string;
  tags: string[];
  markdown: string;
}

export interface ExperienceItem {
  slug: string;
  fileName: string;
  role: string;
  company: string;
  period: string;
  bullets: string[];
  markdown: string;
}

export const PROFILE = {
  name: "Akshay Kumar Gupta",
  shortName: "Akshay Gupta",
  role: "Software Engineer III",
  company: "JPMorgan Chase & Co.",
  experienceYears: "8+",
  headline: "Senior Software Engineer building Open Banking and AI engineering platforms.",
  summary:
    "Senior Software Engineer with 8+ years of experience designing and building enterprise-scale backend systems using Java, Spring Boot, microservices, PostgreSQL, Kafka, Docker, and AWS. Proven experience delivering secure Open Banking solutions based on the Financial Data Exchange (FDX) standard and building AI-powered engineering platforms that improve developer productivity.",
  email: "hello@akshaygupta.me",
  resumeUrl: "/assets/Akshay-Kumar-Gupta-Resume.pdf",
  resumeFileName: "Akshay-Kumar-Gupta-Resume.pdf",
  avatarUrl: "/android-chrome-192x192.png",
  formspreeEndpoint: "https://formspree.io/f/xwvgaebe",
  links: {
    linkedin: "https://www.linkedin.com/in/akshayx11/",
    github: "https://github.com/akshayx11",
    goodsenpai: "https://goodsenpai.com/akshayguptame",
    lite: "/lite.html",
    intro: "/intro.html",
    pythonCert: "https://www.udemy.com/certificate/UC-9f537a83-40f4-48d7-8902-1953de99b2de/",
  },
  metrics: [
    { value: "8+", label: "years building enterprise software" },
    { value: "60%", label: "development effort reduced with DevKit" },
    { value: "10M+", label: "learners reached on Edulastic" },
  ],
};

export const PROJECTS: ProjectDoc[] = [
  {
    slug: "open-banking-fdx",
    fileName: "01-Open-Banking-FDX",
    kicker: "Open Banking",
    title: "Open Banking Platform (FDX)",
    summary:
      "Designed and developed secure Open Banking services implementing the Financial Data Exchange (FDX) standard using Java, Spring Boot, Kafka, PostgreSQL, and AWS.",
    impact: "Standardized Liquibase & Spinnaker rollback strategy for reliable schema deployments",
    tags: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "AWS", "Liquibase", "Spinnaker"],
    markdown: `# Open Banking Platform (FDX)

**Category:** Open Banking · Enterprise Financial Systems
**Organization:** JPMorgan Chase & Co.

## Overview
Designed and developed secure Open Banking services implementing the **Financial Data Exchange (FDX)** standard using Java, Spring Boot, Kafka, PostgreSQL, and AWS.

## Key Engineering Highlights
- **FDX Export APIs & Consent Management:** Built FDX-compliant export endpoints, customer-authorized consent management services, and event-driven microservices.
- **Database Rollback Strategy:** Defined and implemented a standardized **Liquibase** and **Spinnaker** rollback strategy for reliable schema deployments and recovery.
- **Enterprise Scale & Compliance:** Delivered scalable, production-ready REST APIs aligned with strict financial security and compliance standards.

## Tech Stack
\`Java\` · \`Spring Boot\` · \`Kafka\` · \`PostgreSQL\` · \`AWS\` · \`Liquibase\` · \`Spinnaker\` · \`Microservices\`
`,
  },
  {
    slug: "devkit-ai-platform",
    fileName: "02-DevKit-AI-Platform",
    kicker: "AI Engineering Platform",
    title: "DevKit – AI-Powered PDLC Platform",
    summary:
      "Internal AI-powered Project Development Lifecycle (PDLC) platform integrating repositories, Jira, Confluence, and Bitbucket via MCP for contextual knowledge retrieval and SDLC automation.",
    impact: "~60% development effort reduction across a 20-member engineering team",
    tags: ["LLMs", "Agentic AI", "MCP", "RAG", "Context Engine"],
    markdown: `# DevKit – AI-Powered PDLC Platform

**Category:** AI Engineering & Developer Productivity
**Impact:** ~60% development effort reduction across a 20-member engineering team

## Overview
Architected and led **DevKit**, an internal AI-powered **Project Development Lifecycle (PDLC)** platform that accelerates software delivery through intelligent automation and contextual knowledge retrieval.

## Key Engineering Highlights
- **Contextual Knowledge Engine:** Integrated code repositories, **Jira**, **Confluence**, and **Bitbucket** via **Model Context Protocol (MCP)** to improve AI accuracy, reduce token utilization, and enforce enterprise coding standards.
- **End-to-End SDLC Automation:** Automated requirement analysis, implementation planning, documentation, pull request reviews, and developer onboarding.

## Tech Stack
\`LLMs\` · \`AI Agents\` · \`MCP (Model Context Protocol)\` · \`RAG\` · \`Prompt Engineering\`
`,
  },
  {
    slug: "lumen-cloud-manager",
    fileName: "03-Lumen-Cloud-Manager",
    kicker: "Cloud Management",
    title: "Lumen Cloud Application Manager (CAM)",
    summary:
      "Orchestrated and automated infrastructure, application, and service delivery across multi-cloud providers including AWS, GCP, Azure, and Lumen Cloud.",
    impact: "30% deployment efficiency improvement through automation",
    tags: ["Java", "Python", "MongoDB", "AngularJS", "AWS", "Azure", "GCP"],
    markdown: `# Lumen's Cloud Application Manager (CAM)

**Category:** Multi-Cloud Orchestration
**Organization:** Lumen Technologies
**Impact:** 30% deployment efficiency improvement through automation

## Overview
Developed backend services and REST APIs for Lumen's Cloud Application Manager, enabling unified orchestration across multiple cloud providers.

## Key Engineering Highlights
- **Multi-Cloud Integration:** Integrated **AWS**, **Azure**, **Google Cloud Platform (GCP)**, and **Lumen Cloud** services into automated cloud management workflows.
- **Deployment Automation:** Improved deployment efficiency by **30%** while collaborating closely with product and engineering teams on new features and production performance.

## Tech Stack
\`Java\` · \`Python\` · \`MongoDB\` · \`AngularJS\` · \`AWS\` · \`Azure\` · \`GCP\`
`,
  },
  {
    slug: "edulastic-lms",
    fileName: "04-Edulastic-LMS",
    kicker: "Learning Platform",
    title: "Edulastic – Learning Management System",
    summary:
      "Feature development, issue resolution, and full lifecycle ownership for a large-scale learning management system serving millions of students and educators.",
    impact: "10M+ users served globally",
    tags: ["Node.js", "Java", "MongoDB", "MySQL", "Firebase", "JavaScript"],
    markdown: `# Edulastic – Learning Management System

**Category:** EdTech · High-Scale Web Platform
**Organization:** Snapwiz Edutec India Pvt. Ltd.
**Impact:** Over 10 million users served

## Overview
Contributed to backend and frontend features for the **Edulastic** learning management platform, supporting assessments and classroom workflows at scale.

## Key Engineering Highlights
- **Full-Stack Delivery:** Built backend capabilities with **Node.js**, **Java**, **MongoDB**, and **MySQL**, alongside interactive frontend features in **JavaScript (ES6)**, **jQuery**, **HTML5**, and **CSS3**.
- **End-to-End Ownership:** Owned features from implementation through testing, deployment, and production support with QA and product teams.

## Tech Stack
\`Node.js\` · \`Java\` · \`MongoDB\` · \`MySQL\` · \`Firebase\` · \`JavaScript (ES6)\`
`,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    slug: "jpmorgan-chase",
    fileName: "01-JPMorgan-Chase",
    role: "Software Engineer III",
    company: "JPMorgan Chase & Co.",
    period: "April 2025 – Present",
    bullets: [
      "Leading backend engineering initiatives for the India team, collaborating with Product Owners, Project Leads, and global engineering teams.",
      "Designing and developing Open Banking services implementing the Financial Data Exchange (FDX) standard using Java, Spring Boot, Kafka, PostgreSQL, and AWS.",
      "Defined and implemented an enterprise database rollback strategy using Liquibase and Spinnaker for standardized schema migrations.",
      "Architected and led the development of DevKit, an AI-powered engineering platform leveraging LLMs, AI agents, and MCP to automate SDLC workflows.",
    ],
    markdown: `# Software Engineer III — JPMorgan Chase & Co.
**Tenure:** April 2025 – Present

- Leading backend engineering initiatives for the India team, collaborating with Product Owners, Project Leads, and global engineering teams.
- Designing and developing Open Banking services implementing the **Financial Data Exchange (FDX)** standard using **Java, Spring Boot, Kafka, PostgreSQL, and AWS**.
- Defined and implemented an enterprise database rollback strategy using **Liquibase** and **Spinnaker** for standardized schema migrations.
- Architected and led **DevKit**, an AI-powered engineering platform leveraging **LLMs, AI agents, and MCP** to automate SDLC workflows.
`,
  },
  {
    slug: "mckinsey",
    fileName: "02-McKinsey-and-Company",
    role: "Software Engineer II",
    company: "McKinsey & Company",
    period: "August 2022 – December 2024",
    bullets: [
      "Designed and delivered enterprise applications across healthcare, pharma, fintech, and AI domains using Java, Spring Boot, Python, Node.js, React.js, Kafka, Redis, and AWS.",
      "Led a 10+ engineer backend team for a global pharmaceutical client, coordinating technical delivery, conducting design reviews, and mentoring engineers.",
      "Developed GenAI applications using OpenAI, LangChain, Prompt Engineering, Vector Databases, and RAG for enterprise use cases.",
      "Built ELK Stack solutions and Kibana plugins to enhance observability and operational monitoring.",
    ],
    markdown: `# Software Engineer II — McKinsey & Company
**Tenure:** August 2022 – December 2024

- Designed and delivered enterprise applications across healthcare, pharmaceutical, fintech, and AI domains using **Java, Spring Boot, Python, Node.js, React.js, Kafka, Redis, and AWS**.
- Led a **10+ engineer backend team** for a global pharmaceutical client, coordinating technical delivery, conducting design reviews, and mentoring engineers.
- Developed GenAI applications using **OpenAI, LangChain, Prompt Engineering, Vector Databases, and RAG** for enterprise use cases.
- Built **ELK Stack** solutions and **Kibana plugins** to enhance observability and operational monitoring.
`,
  },
  {
    slug: "lumen",
    fileName: "03-Lumen-Technologies",
    role: "Software Development Consultant I",
    company: "Lumen Technologies",
    period: "September 2020 – August 2022",
    bullets: [
      "Developed backend services and microservices for Lumen's Cloud Application Manager (CAM) using Java, Python, MongoDB, and AngularJS.",
      "Built REST APIs and cloud management features by integrating AWS, Azure, and Google Cloud Platform (GCP) services.",
      "Partnered with product and engineering teams to ship new features, resolve production issues, and improve application performance.",
    ],
    markdown: `# Software Development Consultant I — Lumen Technologies
**Tenure:** September 2020 – August 2022

- Developed backend services and microservices for Lumen's **Cloud Application Manager (CAM)** using **Java, Python, MongoDB, and AngularJS**.
- Built REST APIs and cloud management features integrating **AWS, Azure, and Google Cloud Platform (GCP)** services.
- Partnered with product and engineering teams to ship features, resolve production issues, and improve performance.
`,
  },
  {
    slug: "snapwiz",
    fileName: "04-Snapwiz-Edutec",
    role: "Software Engineer",
    company: "Snapwiz Edutec India Pvt. Ltd.",
    period: "March 2018 – September 2020",
    bullets: [
      "Developed backend features for the Edulastic learning platform using Node.js, Java, MongoDB, and MySQL.",
      "Built frontend features using JavaScript (ES6), jQuery, HTML5, and CSS3 to improve the learning experience.",
      "Owned features from implementation through testing, deployment, and production support while working with product and QA teams.",
    ],
    markdown: `# Software Engineer — Snapwiz Edutec India Pvt. Ltd.
**Tenure:** March 2018 – September 2020

- Developed backend features for the **Edulastic** learning platform using **Node.js, Java, MongoDB, and MySQL**.
- Built frontend features using **JavaScript (ES6), jQuery, HTML5, and CSS3**.
- Owned features from implementation through testing, deployment, and production support with product and QA teams.
`,
  },
];

export const SKILLS = [
  { group: "Core Expertise", items: "Distributed Systems, Event-Driven Architecture, System Design, AI Engineering, Cloud-Native Applications" },
  { group: "Languages", items: "Java, Python, JavaScript, Node.js, HTML5, CSS3" },
  { group: "Backend", items: "Spring Boot, Hibernate, Kafka, REST APIs, Microservices" },
  { group: "Frontend", items: "React, Next.js" },
  { group: "AI Technologies", items: "MCP (Model Context Protocol), LLMs, Agentic AI, RAG, Prompt Engineering, Vector Databases" },
  { group: "Cloud & DevOps", items: "AWS, Docker, Kubernetes, Terraform, Git, Bitbucket, Liquibase, Spinnaker" },
  { group: "Databases", items: "PostgreSQL, MongoDB, MySQL, Redis, Pinecone, ChromaDB" },
  { group: "Developer Tools & OS", items: "IntelliJ IDEA, VS Code, PyCharm, Jira, Confluence, Linux, macOS, Windows" },
];

export const EDUCATION = [
  {
    degree: "M.Tech, Computer Science",
    institution: "DIT University, Dehradun",
    details: "2017 · 7.89 CGPA (78.9%)",
  },
  {
    degree: "B.Tech, Information Technology",
    institution: "Dehradun Institute of Technology, Dehradun",
    details: "2015 · 69.48%",
  },
];

export const ABOUT_MARKDOWN = `# Akshay Kumar Gupta
**Senior Software Engineer (Software Engineer III) · 8+ Years Experience**

${PROFILE.summary}

## Quick Links
- **Email:** [hello@akshaygupta.me](mailto:hello@akshaygupta.me)
- **LinkedIn:** [linkedin.com/in/akshayx11](${PROFILE.links.linkedin})
- **GitHub:** [github.com/akshayx11](${PROFILE.links.github})
- **GoodSenpai:** [goodsenpai.com/akshayguptame](${PROFILE.links.goodsenpai})
- **Resume PDF:** [Download Resume](${PROFILE.resumeUrl})

## Highlights
- **8+ years** building enterprise software across financial services, healthcare, telecom, and edtech
- **~60% development effort reduced** across a 20-member team with DevKit AI automation
- **10M+ learners** reached through Edulastic platform work
`;

export const SKILLS_MARKDOWN = `# Technical Toolkit

${SKILLS.map((s) => `## ${s.group}\n${s.items}\n`).join("\n")}
`;

export const EDUCATION_MARKDOWN = `# Education & Certifications

## Education
- **M.Tech, Computer Science** — DIT University, Dehradun (2017 · 7.89 CGPA / 78.9%)
- **B.Tech, Information Technology** — Dehradun Institute of Technology, Dehradun (2015 · 69.48%)

## Certifications & Achievements
- [Course in Python (Udemy Certificate)](${PROFILE.links.pythonCert})
- Courses in GenAI and Java (J2SE and J2EE)
- Received **Spot Award** from company for delivering quality software on time
`;
