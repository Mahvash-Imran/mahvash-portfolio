export const personal = {
  name: "Mahvash Imran",
  title: "Software Engineer",
  tagline: "Building AI-powered tools & human-centered experiences",
  bio: "Software Engineering student at GIKI with a focus on building reliable, user-centered applications across AI, full-stack, and systems. I combine strong fundamentals in software design with hands-on experience in machine learning, NLP, and modern web development. I aim to deliver thoughtful engineering—from intuitive interfaces to robust backends—that addresses real problems with clarity and care.",
  location: "Pakistan",
  university: "GIKI, Topi",
  gpa: "3.56 / 4.0",
  email: "imranmahvash@gmail.com",
  linkedin: "https://linkedin.com/in/mahvash-imran",
  github: "https://github.com/Mahvash-Imran",
  availableFor: ["Internships & Jobs", "Research Roles", "Open Source"],
};

export const skills = {
  languages: ["Python", "JavaScript", "C++", "C", "SQL", "MATLAB", "LaTeX"],
  frontend: ["React", "TailwindCSS", "HTML/CSS", "SVG"],
  backend: ["FastAPI", "PostgreSQL", "Docker", "Node.js"],
  aiml: ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face", "BERT", "OpenAI API", "SHAP", "LIME"],
  tools: ["Git/GitHub", "VS Code", "Google Colab", "Vercel", "GCP", "Notion"],
  soft: ["Analytical Thinking", "Leadership", "Teamwork", "Communication"],
};

export const experience = [
  {
    role: "DBMS Intern",
    company: "Certura",
    period: "Aug 2025",
    type: "Internship",
    points: [
      "Designed e-commerce database tables with proper entity relationships",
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
      "Designed and enhanced interfaces for improved accessibility and user flow",
      "Worked closely with developers for seamless design–code integration",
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
      "An AI-driven system that analyzes resumes, assesses skill relevance, and generates personalized improvement suggestions. Features SHAP/LIME explainability for transparent, trustworthy AI feedback.",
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
  { name: "Developing Frontend Apps with React", issuer: "IBM / Coursera", color: "#9899A6" },
];

export const achievements = [
  { title: "Top 5 in Faculty", detail: "Ranked among top 5 students out of 45 based on CGPA" },
  { title: "Dean's Honor List", detail: "Recognized 3 out of 4 semesters at GIKI" },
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
    detail: "GPA: 3.62 / 4.0 · Topi, Swabi",
    courses: ["Machine Learning", "Deep Learning", "NLP", "DBMS", "Cloud Computing", "HCI & UI/UX", "DSA", "OS"],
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
