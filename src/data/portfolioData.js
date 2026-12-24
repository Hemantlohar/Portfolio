export const portfolioData = {
  personal: {
    name: "Hemant",
    fullName: "Hemant Panwar",
    location: "Vadodara, Gujarat, India",
    tagline: "Hello, it's me",
    heroTitle: "Full-Stack & AI Developer",
    secondaryTitle: "Full-Stack Web Apps, Applied AI & Clean UI Engineering",
    shortBio:
      "MCA student specializing in web development, cybersecurity, and AI-powered applications — building from React & Next.js interfaces to Java, Node.js, and FastAPI backends.",
    detailedBio:
      "I focus on turning complex ideas into fast, usable software — combining modern frontend frameworks like React, Next.js, and TypeScript with Java, Node.js, Express.js, Python, FastAPI, Supabase, and applied machine learning.\n\nAcross projects like Sitebot (an AI chatbot platform built with Gemini, pgvector, and streaming chat), PhishNet-AI (a Java & SQL phishing email detection system), and GeoRock-AI, I enjoy owning the full path from architecture and UI design to deployment. Outside code, I serve as Community Manager & Event Organizer at GirlScript Summer of Code (GSSoC).",
    email: "hemantlohar005@gmail.com",
    avatar: "/hemant.jpeg",
    logo: "/logo.webp",
    // Tip: To self-host your CV permanently, put your PDF at public/resume.pdf and set resumeUrl: "/resume.pdf"
    resumeUrl: "https://drive.google.com/file/d/16Us1Se4cbHFdvNBLU4JzBIlRtTETAdiG/view?usp=sharing"
  },
  socials: {
    instagram: "https://www.instagram.com/hemant_lohar09/",
    github: "https://github.com/Hemantlohar",
    linkedin: "https://www.linkedin.com/in/hemant-panwar-270904hdr/",
    // x: "https://x.com/HemantLohar09"
  },
  skills: [
    {
      category: "Languages",
      items: ["Java", "JavaScript (ES6+)", "TypeScript", "Python", "C", "C++", "SQL"]
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Responsive UI"]
    },
    {
      category: "Backend & Data",
      items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "PostgreSQL", "MySQL", "Supabase", "Upstash Redis"]
    },
    {
      category: "AI & Security",
      items: ["Google Gemini", "RAG / pgvector", "XGBoost", "SHAP", "Computer Vision", "Auth & Access Control", "Cybersecurity"]
    },
    {
      category: "Tools & Core CS",
      items: ["Git & GitHub", "Postman", "Linux CLI", "VS Code", "DSA", "TCP/IP & OSI", "Cloudflare Pages"]
    }
  ],
  experience: [
    {
      id: "gssoc",
      organization: "GirlScript Summer of Code (GSSoC)",
      role: "Community Manager, Discord Manager & Event Organizer",
      period: "2024 – Present",
      location: "India",
      type: "Open Source",
      metrics: [
        { value: "70,000+", label: "Developers & students engaged" },
        { value: "6", label: "Open-source events organized" }
      ],
      highlights: [
        "Served as Community Manager, Discord Manager, and Event Organizer for a national open-source developer community.",
        "Managed and engaged over 70,000 developers and students, facilitating contributor onboarding and collaboration.",
        "Organized and coordinated six open-source events focused on contributor engagement and community participation.",
        "Collaborated closely with mentors, contributors, and organizing teams to coordinate smooth event execution."
      ],
      tags: ["Open Source", "Community", "Discord Management", "Event Coordination"]
    }
  ],
  achievements: [
    {
      title: "Postman API Fundamentals Student Expert",
      issuer: "Postman",
      description:
        "Earned the official Postman API Fundamentals Student Expert digital badge along with exclusive Postman community swag."
    },
    {
      title: "GSSoC Appreciation & Recognition",
      issuer: "GirlScript Summer of Code",
      description:
        "Awarded certificates, badges, and appreciation letters for open-source community contributions and event coordination."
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
        "AI website bot builder that crawls site content and creates embeddable customer-support chatbots powered by Next.js, TypeScript, Supabase pgvector, PostgreSQL, and Google Gemini.",
      overview:
        "Sitebot is a full-stack AI chatbot platform that crawls website content and turns it into customizable customer-support assistants embeddable via a single script tag. It combines Google Gemini with Supabase pgvector for retrieval-augmented generation, backed by user authentication, database access controls, and streaming chat responses.",
      highlights: [
        "Built an AI chatbot platform that crawls website content into customizable embeddable support widgets via a script tag",
        "Integrated Google Gemini and Supabase pgvector to retrieve relevant site context and generate grounded responses",
        "Implemented user authentication, PostgreSQL database access controls, and streaming chat responses",
        "End-to-end Next.js and TypeScript architecture for both dashboard management and real-time widget delivery"
      ],
      tags: ["Next.js", "TypeScript", "Supabase", "pgvector", "PostgreSQL", "Gemini API"],
      githubUrl: "https://github.com/Hemantlohar/Sitebot",
      liveUrl: "",
      image: "",
      link: "https://github.com/Hemantlohar/Sitebot"
    },
    {
      id: "phishnet-ai",
      title: "PhishNet-AI",
      category: "Cybersecurity / Full-Stack",
      filterCategories: ["AI & ML", "Full-Stack / Web"],
      language: "Java",
      visibility: "Public",
      description:
        "AI-based phishing email detection system built with Java, SQL, HTML, CSS, and Bootstrap to analyze suspicious emails and report potential security threats.",
      overview:
        "PhishNet-AI is a phishing email analysis system designed to identify suspicious messages and flag potential security threats. It pairs Java-based backend logic, email validation, authentication, and SQL database integration with responsive analysis and threat-reporting interfaces.",
      highlights: [
        "Developed an email analysis system to identify phishing and suspicious messages using detection workflows",
        "Implemented Java-based backend functionality, user authentication, email validation, and SQL database integration",
        "Designed responsive threat-reporting and email-analysis interfaces using HTML, CSS, and Bootstrap",
        "Coordinated technical implementation and project milestones across backend and frontend integration"
      ],
      tags: ["Java", "SQL", "HTML", "CSS", "Bootstrap", "Cybersecurity"],
      githubUrl: "https://github.com/Hemantlohar/PhishNet-AI",
      liveUrl: "",
      image: "",
      link: "https://github.com/Hemantlohar/PhishNet-AI"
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
      tags: ["React", "FastAPI", "XGBoost", "SHAP", "Computer Vision"],
      githubUrl: "https://github.com/Hemantlohar/GeoRock-AI",
      liveUrl: "",
      image: "",
      link: "https://github.com/Hemantlohar/GeoRock-AI"
    },
    {
      id: "zyra-travels",
      title: "Zyra-Travels",
      category: "Full-Stack / Web Design",
      filterCategories: ["Full-Stack / Web", "Web & UI"],
      language: "JavaScript",
      visibility: "Public",
      description:
        "Responsive full-stack travel platform built with JavaScript, Node.js, Express.js, HTML, and CSS featuring interactive maps, destination exploration, and package browsing.",
      overview:
        "Zyra-Travels is a responsive travel platform built with a JavaScript frontend and a Node.js / Express.js backend. It lets users explore destinations through interactive maps and browse curated travel packages with clean visual pacing across desktop and mobile.",
      highlights: [
        "Developed a responsive travel website featuring destination exploration and travel package browsing",
        "Implemented interactive destination viewing experiences using interactive maps",
        "Built frontend and backend functionality using JavaScript, Node.js, and Express.js",
        "Focused on clean visual hierarchy, readability, and smooth mobile responsiveness"
      ],
      tags: ["JavaScript", "Node.js", "Express.js", "HTML", "CSS"],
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
        "Personal software developer portfolio built with React, Vite, React Router, custom Canvas 2D and WebGL1 visuals, and a centralized data architecture.",
      overview:
        "My personal developer portfolio built with React, Vite, and React Router around a single centralized data file so projects, experience, skills, and education stay easy to maintain. Combines custom Canvas 2D shadow typography, a native WebGL1 liquid chrome shader, and fast static delivery on Cloudflare Pages.",
      highlights: [
        "Hybrid single-page React + Vite layout with dedicated /projects/:id case-study pages",
        "Custom sprite-cached Canvas 2D hero and native WebGL1 liquid chrome shader with zero 3D library bloat",
        "Centralized data config in portfolioData.js with responsive CSS design tokens",
        "Deployed statically on Cloudflare Pages with SEO metadata, sitemap, and SPA routing"
      ],
      tags: ["React", "Vite", "WebGL", "CSS3", "UI/UX"],
      githubUrl: "https://github.com/Hemantlohar/Portfolio",
      liveUrl: "https://hemantpanwar.pages.dev",
      image: "",
      link: "https://github.com/Hemantlohar/Portfolio"
    }
  ],
  career: [
    {
      institution: "Parul University",
      qualification: "Master of Computer Applications (MCA)",
      period: "Pursuing",
      year: "2025 – 2027",
      location: "Vadodara, Gujarat, India",
      type: "education",
      highlight: "CGPA: 7.81 — Focusing on web development, cybersecurity, networking, and applied AI systems."
    },
    {
      institution: "Vikram University",
      qualification: "Bachelor of Business Administration (BBA)",
      period: "Graduated",
      year: "2022 – 2025",
      location: "Ujjain, Madhya Pradesh, India",
      type: "education",
      highlight: "CGPA: 7.98 — Built strong foundations in management, communication, and product thinking."
    },
    {
      institution: "SITM",
      qualification: "Diploma in Computer Application",
      period: "Completed",
      year: "",
      location: "",
      type: "education",
      highlight: "Practical grounding in computer fundamentals, office systems, and application workflows."
    },
    {
      institution: "APS Petlawad",
      qualification: "Senior Secondary (12th)",
      period: "Completed",
      year: "",
      location: "",
      type: "education",
      highlight: ""
    },
    {
      institution: "TSVPS",
      qualification: "Secondary School (10th)",
      period: "Completed",
      year: "",
      location: "",
      type: "education",
      highlight: ""
    }
  ],
  about: {
    tag: "About Me",
    headline: "Building thoughtful software with code, AI, and clean design.",
    storyParagraphs: [
      "I'm Hemant Panwar, an MCA student at Parul University in Vadodara, India, specializing in full-stack web development, cybersecurity, and AI-powered applications. I enjoy pairing clean frontend craft with dependable Java, Node.js, and Python backends.",
      "Most of my recent work spans applied AI and secure web systems — from building Sitebot (Next.js, Gemini, Supabase pgvector, streaming chat) to PhishNet-AI (Java & SQL phishing email detection), GeoRock-AI, and full-stack apps like Zyra-Travels.",
      "Beyond shipping code, I actively support open source as Community Manager, Discord Manager, and Event Organizer at GirlScript Summer of Code (GSSoC), engaging 70,000+ developers and coordinating six community events."
    ],
    highlights: [
      {
        title: "Full-Stack Engineering",
        desc: "End-to-end apps with React, Next.js, TypeScript, Node.js, Express, Java, and FastAPI."
      },
      {
        title: "Applied AI & Security",
        desc: "RAG chatbots, pgvector search, XGBoost, SHAP, CV, auth, and phishing detection."
      },
      {
        title: "Open Source & Community",
        desc: "Managing 70,000+ developers and running open-source events at GSSoC."
      }
    ]
  }
};
