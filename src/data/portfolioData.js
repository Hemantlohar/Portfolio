export const portfolioData = {
  personal: {
    name: "Hemant",
    fullName: "Hemant Panwar",
    tagline: "Hello, it's me",
    heroTitle: "Full-Stack & AI Developer",
    secondaryTitle: "Full-Stack Web Apps, Applied AI & Clean UI Engineering",
    shortBio:
      "MCA graduate and software developer building full-stack web applications and AI-powered products — from clean React & Next.js interfaces to FastAPI backends and ML pipelines.",
    detailedBio:
      "I focus on turning complex ideas into fast, usable software — combining modern frontend frameworks like React, Next.js, and TypeScript with Python, FastAPI, Supabase, and applied machine learning.\n\nAcross projects like Sitebot (an AI chatbot SaaS powered by Gemini and pgvector), GeoRock-AI (real-time geotechnical prediction with XGBoost & computer vision), and PhishNet-AI, I enjoy owning the full path from architecture and UI design to deployment. I'm open to software engineering roles, collaborations, and impactful product builds.",
    email: "hemantlohar005@gmail.com",
    avatar: "/hemant.jpeg",
    logo: "/logo.png",
    // Tip: To self-host your CV permanently, put your PDF at public/resume.pdf and set resumeUrl: "/resume.pdf"
    resumeUrl: "https://drive.google.com/file/d/16Us1Se4cbHFdvNBLU4JzBIlRtTETAdiG/view?usp=sharing"
  },
  socials: {
    dribbble: "https://dribbble.com/Hemant_panwar21",
    instagram: "https://www.instagram.com/hemant_lohar09/",
    github: "https://github.com/Hemantlohar",
    linkedin: "https://www.linkedin.com/in/hemant-panwar-40195317a/"
  },
  skills: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Responsive UI"]
    },
    {
      category: "Backend & APIs",
      items: ["Node.js", "Python", "FastAPI", "REST APIs", "Embeddable Widgets"]
    },
    {
      category: "AI & Machine Learning",
      items: ["Google Gemini API", "RAG / pgvector", "XGBoost", "Explainable AI (SHAP)", "Computer Vision"]
    },
    {
      category: "Data & Tooling",
      items: ["Supabase", "PostgreSQL", "Git & GitHub", "Vite", "Cloudflare Pages"]
    },
    {
      category: "Design & Product",
      items: ["UI/UX Design", "Wireframing", "Visual Hierarchy", "Interactive Prototyping"]
    }
  ],
  process: [
    {
      step: "01",
      title: "Discovery & Scope",
      items: ["Problem Definition", "User Needs", "Feature Prioritization", "Success Criteria"]
    },
    {
      step: "02",
      title: "Architecture & UI",
      items: ["System Design", "Data Modeling", "Wireframes & Flow", "Component Structure"]
    },
    {
      step: "03",
      title: "Full-Stack Build",
      items: ["React / Next.js UI", "Backend APIs", "Auth & Database", "Clean Modular Code"]
    },
    {
      step: "04",
      title: "AI & Data Integration",
      items: ["LLM / RAG Pipelines", "ML Model Serving", "Vector Search", "Explainable Outputs"]
    },
    {
      step: "05",
      title: "Testing & Optimization",
      items: ["Edge-Case QA", "Responsive Audits", "Performance Tuning", "Accessibility Checks"]
    },
    {
      step: "06",
      title: "Deploy & Iterate",
      items: ["CI/CD Deployment", "Documentation", "Monitoring", "Continuous Polish"]
    }
  ],
  // Leave liveUrl or image empty when not available; cards fall back cleanly.
  projects: [
    {
      id: "sitebot",
      title: "Sitebot",
      category: "AI / Full-Stack SaaS",
      filterCategories: ["AI & ML", "Full-Stack / Web"],
      language: "TypeScript",
      visibility: "Public",
      description:
        "AI Chatbot SaaS built with Next.js 16, Google Gemini API, Supabase pgvector, and embeddable widget script for real-time customer support.",
      overview:
        "Sitebot is a SaaS chatbot platform designed for websites that need quick, context-aware customer support. It pairs a Next.js 16 dashboard with Google Gemini and Supabase pgvector so site owners can ground replies in their own content and drop a lightweight chat widget straight onto any page.",
      highlights: [
        "Built with Next.js 16 and TypeScript for the dashboard and backend routes",
        "Uses Google Gemini API with Supabase pgvector for retrieval-augmented responses",
        "Includes an embeddable widget script for adding the assistant to external sites",
        "Supports real-time customer Q&A without building a separate support backend"
      ],
      tags: ["Next.js 16", "TypeScript", "Gemini API", "Supabase pgvector"],
      githubUrl: "https://github.com/Hemantlohar/Sitebot",
      liveUrl: "",
      image: "",
      link: "https://github.com/Hemantlohar/Sitebot"
    },
    {
      id: "georock-ai",
      title: "GeoRock-AI",
      category: "AI / Machine Learning",
      filterCategories: ["AI & ML", "Full-Stack / Web"],
      language: "Python",
      visibility: "Public",
      description:
        "AI-powered rockfall prediction & geotechnical slope stability monitoring system for open-pit mines using XGBoost, Explainable AI (SHAP), Computer Vision, FastAPI, and React.",
      overview:
        "GeoRock-AI explores predictive safety monitoring for open-pit mining by combining slope stability data, computer vision, and tabular ML models. A FastAPI backend serves XGBoost predictions with SHAP explanations so a React frontend can surface risk factors clearly instead of showing a black-box score.",
      highlights: [
        "Trains XGBoost models for rockfall risk and slope stability prediction",
        "Integrates SHAP to make model predictions easier to inspect and explain",
        "Combines computer vision workflows with a FastAPI prediction backend",
        "Connects to a React interface for monitoring outputs and risk indicators"
      ],
      tags: ["React", "FastAPI", "XGBoost", "Computer Vision"],
      githubUrl: "https://github.com/Hemantlohar/GeoRock-AI",
      liveUrl: "",
      image: "",
      link: "https://github.com/Hemantlohar/GeoRock-AI"
    },
    {
      id: "phishnet-ai",
      title: "PhishNet-AI",
      category: "Cybersecurity / Web",
      filterCategories: ["AI & ML", "Full-Stack / Web"],
      language: "HTML",
      visibility: "Public",
      description:
        "Phishing detection and URL security analysis web interface built to help identify suspicious links and protect users from online threats.",
      overview:
        "PhishNet-AI is a web interface focused on URL checking and phishing awareness. It gives users a straightforward way to inspect suspicious links before clicking them, keeping the experience simple enough to use without a security background.",
      highlights: [
        "Focused web interface for phishing detection and URL security checks",
        "Designed to help users spot suspicious links quickly before opening them",
        "Clean, lightweight HTML structure that stays fast and easy to navigate",
        "Built around practical everyday threat awareness for non-technical users"
      ],
      tags: ["HTML", "Cybersecurity", "AI", "Web App"],
      githubUrl: "https://github.com/Hemantlohar/PhishNet-AI",
      liveUrl: "",
      image: "",
      link: "https://github.com/Hemantlohar/PhishNet-AI"
    },
    {
      id: "zyra-travels",
      title: "Zyra-Travels",
      category: "Web Design",
      filterCategories: ["Web & UI"],
      language: "HTML",
      visibility: "Public",
      description:
        "Modern, responsive travel and destination showcase website crafted with clean layouts, visual hierarchy, and smooth CSS styling.",
      overview:
        "Zyra-Travels is a responsive travel and destination showcase website focused on layout, readability, and visual pacing. It explores how clear typography, spacing, and image-led sections can present travel content comfortably on both desktop and mobile screens.",
      highlights: [
        "Fully responsive destination showcase built with semantic HTML and CSS3",
        "Emphasizes visual hierarchy, balanced spacing, and easy scanning",
        "Adapts cleanly across desktop, tablet, and mobile screen sizes",
        "Zero heavy framework overhead for quick initial load times"
      ],
      tags: ["HTML", "CSS3", "Responsive Design", "UI/UX"],
      githubUrl: "https://github.com/Hemantlohar/Zyra-Travels",
      liveUrl: "",
      image: "",
      link: "https://github.com/Hemantlohar/Zyra-Travels"
    },
    {
      id: "portfolio",
      title: "Developer Portfolio",
      category: "Frontend & UI Design",
      filterCategories: ["Full-Stack / Web", "Web & UI"],
      language: "JavaScript",
      visibility: "Public",
      description:
        "Personal software developer & UI designer portfolio built with React, Vite, React Router, and a centralized data architecture.",
      overview:
        "My personal developer portfolio built with React, Vite, and React Router around a single centralized data file so projects, skills, and timeline entries stay easy to maintain. The design keeps things focused on high-contrast dark surfaces, clear typography, and fast static delivery.",
      highlights: [
        "Multi-page React + Vite setup with client-side routing via React Router",
        "Centralized data config in portfolioData.js for quick content updates",
        "Custom CSS design tokens and responsive layouts with zero UI library bloat",
        "Configured for simple static deployment on Cloudflare Pages"
      ],
      tags: ["React", "Vite", "CSS3", "UI/UX"],
      githubUrl: "https://github.com/Hemantlohar/Portfolio",
      liveUrl: "",
      image: "",
      link: "https://github.com/Hemantlohar/Portfolio"
    }
  ],
  career: [
    {
      institution: "Parul University",
      qualification: "Master of Computer Applications (MCA)",
      period: "Post-Graduated",
      year: "",
      type: "education",
      highlight: "Focused on software engineering, full-stack web development, and applied AI systems."
    },
    {
      institution: "Royal College",
      qualification: "Bachelor of Business Administration (BBA)",
      period: "Graduated",
      year: "",
      type: "education",
      highlight: "Built foundational skills in management, communication, and product thinking."
    },
    {
      institution: "SITM",
      qualification: "Diploma in Computer Application",
      period: "Completed",
      year: "",
      type: "education",
      highlight: "Practical grounding in computer fundamentals, office systems, and application workflows."
    },
    {
      institution: "APS Petlawad",
      qualification: "Senior Secondary (12th)",
      period: "Completed",
      year: "",
      type: "education",
      highlight: ""
    },
    {
      institution: "TSVPS",
      qualification: "Secondary School (10th)",
      period: "Completed",
      year: "",
      type: "education",
      highlight: ""
    }
  ],
  about: {
    tag: "About Me",
    headline: "Building thoughtful software with code, AI, and clean design.",
    storyParagraphs: [
      "I'm Hemant Panwar, a software developer with an MCA from Parul University who enjoys bridging engineering depth with clean, intuitive interfaces. I like working on products where strong backend logic meets a calm, effortless user experience.",
      "Most of my recent work centers on full-stack web applications and applied AI — from building Sitebot with Next.js, Gemini API, and Supabase pgvector to exploring predictive ML and computer vision with GeoRock-AI and web security with PhishNet-AI.",
      "I care about writing maintainable code, shipping real projects on GitHub, and continuously sharpening both my engineering fundamentals and UI craft. If you're building something ambitious or hiring for a developer role, let's connect."
    ],
    highlights: [
      {
        title: "Full-Stack Engineering",
        desc: "End-to-end apps with React, Next.js, TypeScript, Node.js, and FastAPI."
      },
      {
        title: "Applied AI & ML",
        desc: "RAG chatbots, vector search, XGBoost models, SHAP explainability, and CV."
      },
      {
        title: "Product & UI Craft",
        desc: "Clean layouts, clear typography, accessibility, and responsive interfaces."
      }
    ]
  }
};
