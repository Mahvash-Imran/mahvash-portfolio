export const personal = {
  name: "Mahvash Imran",
  title: "Software Engineer",
  tagline: "Building AI-powered tools & human-centered experiences",
  bio: "Software Engineering student at GIKI and Mitacs Globalink Research Intern at Polytechnique Montréal, working on UX design for and with AI. I build reliable, user-centered applications across AI, full-stack, and systems, combining strong fundamentals in software design with hands-on experience in machine learning, LLMs, and modern web development.",
  researchInterests: "Human-computer interaction, UX design for and with AI, mixed reality design tools; human-centered and explainable AI, reliability of LLM-powered software and security systems.",
  location: "Pakistan",
  university: "GIKI, Topi",
  gpa: "3.57 / 4.0",
  email: "imranmahvash@gmail.com",
  linkedin: "https://linkedin.com/in/mahvash-imran",
  github: "https://github.com/Mahvash-Imran",
  availableFor: ["Internships & Jobs", "Research Roles", "Open Source"],
};

export const skills = {
  languages: ["Python", "C++", "C", "JavaScript", "SQL", "MATLAB", "LaTeX"],
  frontend: ["React", "TailwindCSS", "HTML/CSS", "SVG"],
  backend: ["FastAPI", "PostgreSQL", "SQLite", "NumPy", "Pandas", "Matplotlib", "Docker", "Node.js"],
  aiml: ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face", "BERT", "LLM Integration (Groq, OpenAI)", "SHAP", "LIME"],
  tools: ["Figma", "Git/GitHub", "Docker", "GCP", "Vercel", "Google Colab", "VS Code", "Notion"],
  soft: ["Analytical Thinking", "Leadership", "Teamwork", "Communication"],
};

export const experience = [
  {
    role: "Mitacs Globalink Research Intern",
    company: "Polytechnique Montréal",
    period: "Aug 2026 – Oct 2026",
    type: "Research Internship",
    points: [
      "Supervisor: Prof. Jinghui Cheng · Project: User Experience (UX) Design for and with AI",
      "Designed the UI/UX of a mixed reality application giving UI/UX designers a structured, spatial workspace: user flows, interaction design and high-fidelity Figma prototypes",
      "Implemented the application's frontend used in the research study",
    ],
    tags: ["Mixed Reality", "HCI", "UI/UX", "Figma", "Frontend"],
  },
  {
    role: "Artificial Intelligence Intern",
    company: "NUST MachVis Lab",
    period: "Jul 2026 – Aug 2026",
    type: "Research Internship",
    points: [
      "Project: TALASH, an AI-powered system for evaluating academic job candidates",
      "Built a multi-module evaluation pipeline (CV pre-processing, education profile enrichment, research profile analysis, job-skill alignment) presented through a web dashboard",
      "Developed an LLM-based ranking agent (Groq SDK with web search) that classifies university tiers into structured JSON",
      "Integrated open scholarly sources (CORE, Semantic Scholar, CrossRef) as free alternatives to paywalled databases (Scopus, Web of Science, QS/THE)",
    ],
    tags: ["Python", "LLMs", "Groq", "Pipelines", "Web Dashboard"],
  },
  {
    role: "DBMS Intern",
    company: "Certura",
    period: "Aug 2025",
    type: "Internship",
    points: [
      "Designed relational schemas and reports for an e-commerce system (MySQL)",
      "Generated meaningful reports by extracting and combining data",
      "Exported data to .sql/.csv using SQLite/MySQL connectors",
    ],
    tags: ["SQL", "MySQL", "SQLite", "Database Design"],
  },
  {
    role: "UI/UX Designer",
    company: "Talpur Foundation Pakistan",
    period: "Feb 2025",
    type: "Contract",
    points: [
      "Redesigned interfaces for accessibility and user flow",
      "Worked with developers on design-to-code handoff",
      "Improved visual consistency across the platform",
    ],
    tags: ["UI/UX", "Accessibility", "Design Systems"],
  },
  {
    role: "Project-Based Learning in AI",
    company: "IBM SkillsBuild",
    period: "Jun – Aug 2024",
    type: "Program",
    points: [
      "Developed ML, NLP, and data analysis projects",
      "Applied AI to real-world case studies",
      "Enhanced critical thinking through applied research",
    ],
    tags: ["Machine Learning", "NLP", "Data Analysis"],
  },
  {
    role: "Python Development Intern",
    company: "OctaNet",
    period: "Jun – Jul 2024",
    type: "Internship",
    points: [
      "Applied Python OOP and file handling for structured solutions",
      "Built programs using fundamental data structures",
      "Strengthened debugging through hands-on tasks",
    ],
    tags: ["Python", "OOP", "Data Structures"],
  },
];

export const projects = [
  {
    name: "BehterCV",
    subtitle: "AI Resume Reviewer & Generator",
    description:
      "An AI system that analyzes resumes, assesses skill relevance, and generates personalized suggestions. Uses SHAP and LIME to explain model decisions so recommendations are transparent and trustworthy.",
    tags: ["Python", "BERT", "TF-IDF", "Random Forest", "Q-Learning", "SHAP", "LIME"],
    category: "AI/ML",
    github: "https://github.com/Mahvash-Imran",
  },
  {
    name: "AI Mood Journal",
    subtitle: "Emotional Intelligence App",
    description:
      "A full-stack journaling app using transformer-based NLP and speech-to-text to analyze user mood entries and provide personalized emotional support suggestions.",
    tags: ["React", "FastAPI", "PostgreSQL", "Hugging Face", "OpenAI API", "Whisper"],
    category: "AI/ML",
    github: "https://github.com/Mahvash-Imran",
  },
  {
    name: "UMLify",
    subtitle: "UML Diagram Tool",
    description:
      "A web-based UML diagram tool for creating and visualizing software design diagrams interactively, using SVG rendering with software design patterns.",
    tags: ["HTML", "CSS", "JavaScript", "SVG", "Design Patterns"],
    category: "Web",
    github: "https://github.com/Mahvash-Imran",
  },
  {
    name: "Document Manager",
    subtitle: "Cloud-Based DMS",
    description:
      "A cloud-based document management system with authentication, grading, notifications, and offline access. Accompanied by a full SRS document.",
    tags: ["HTML", "CSS", "JavaScript", "PostgreSQL"],
    category: "Web",
    github: "https://github.com/Mahvash-Imran",
  },
  {
    name: "Voice-to-SQL",
    subtitle: "Query Generator",
    description:
      "A voice-driven assistant that turns natural-language questions into SQL and shows the results in live dashboards.",
    tags: ["React", "D3.js", "FastAPI", "PostgreSQL", "Whisper", "GPT", "Docker"],
    category: "AI/ML",
    github: "https://github.com/Mahvash-Imran",
  },
  {
    name: "Search Engine (Exa)",
    subtitle: "Semantic Search Tool",
    description:
      "A lightweight semantic search engine leveraging the Exa API to retrieve and rank relevant information efficiently.",
    tags: ["Python", "Exa API"],
    category: "AI/ML",
    github: "https://github.com/Mahvash-Imran",
  },
  {
    name: "Pokédex RPG",
    subtitle: "C++ Game",
    description:
      "An RPG-style Pokédex application featuring interactive gameplay elements, structured game logic, and core mechanics in C++ with Unity.",
    tags: ["C++", "Unity"],
    category: "Systems",
    github: "https://github.com/Mahvash-Imran",
  },
  {
    name: "Air Quality Monitor",
    subtitle: "FPGA Hardware Project",
    description:
      "An FPGA-based air quality detection system using LED indicators (red/green/yellow) to show real-time air quality levels.",
    tags: ["FPGA", "Embedded Systems", "Hardware"],
    category: "Systems",
    github: "https://github.com/Mahvash-Imran",
  },
];

export const certifications = [
  { name: "Supervised Machine Learning: Regression & Classification", issuer: "Stanford AI / Coursera", color: "#C5E6A6" },
  { name: "Capstone: Retrieving, Processing & Visualizing Data with Python", issuer: "University of Michigan / Coursera", color: "#BDD2A6" },
  { name: "AI for Everyone", issuer: "DeepLearning.AI / Coursera", color: "#B9BEA5" },
  { name: "Getting Started with Git and GitHub", issuer: "IBM / Coursera", color: "#A7AAA4" },
  { name: "Create High-Fidelity Designs and Prototypes in Figma", issuer: "Google / Coursera", color: "#9899A6" },
  { name: "Developing Frontend Apps with React", issuer: "IBM / Coursera", color: "#A99AB0" },
];

export const achievements = [
  { title: "Mitacs Globalink Research Internship Award", detail: "Competitive, fully funded 10-week research placement in Canada · 2026" },
  { title: "Applied AI on AWS — Indus AI Week", detail: "Selected participant; nominated by GIKI on merit for training in cloud-native AI architectures · 2026" },
  { title: "Dean's Honor List", detail: "Four semesters at GIKI, including highest GPA in first semester" },
  { title: "A-Levels Top 3", detail: "Ranked in top 3 in A-Levels at BeaconHouse College" },
  { title: "Head — ACM GIKI", detail: "Head Member, Association for Computing Machinery" },
  { title: "Head — Project Topi", detail: "Community service society leadership" },
  { title: "Team Invictus", detail: "RC Aircraft technical team — competed in DBFC" },
];

export const education = [
  {
    degree: "B.S. Software Engineering",
    institution: "Ghulam Ishaq Khan Institute (GIKI)",
    period: "Sept 2023 — Present",
    detail: "CGPA: 3.57 / 4.0 · Topi, Swabi",
    courses: ["Machine Learning", "Deep Learning", "HCI & UI/UX", "Data Structures & Algorithms", "Database Management Systems", "Software Design & Architecture", "Software Requirements Engineering", "Software Quality Assurance", "Parallel & Distributed Computing", "Software Construction & Development", "Advanced Linear Algebra & Calculus", "Scientific Communication"],
  },
  {
    degree: "Cambridge A-Levels",
    institution: "BeaconHouse College Programme",
    period: "Aug 2020 — Jun 2022",
    detail: "2A*s, 2As",
    courses: [],
  },
  {
    degree: "Cambridge O-Levels",
    institution: "Lahore Grammar School",
    period: "Aug 2017 — Jun 2020",
    detail: "5A*s, 2As",
    courses: [],
  },
];
