/**
 * BHAVYA BISHNOI PORTFOLIO — DATA MODULE
 * Structured strictly according to Bhavya Bishnoi's CV
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "BHAVYA BISHNOI",
    role: "Computer Science & Engineering (AI and ML) | Problem Solver",
    tagline: "B.Tech CSE (AI & ML) student at Lovely Professional University (CGPA: 8.60) passionate about AI/ML, C++ DSA, and modern web development.",
    status: "B.Tech CSE (AI and ML) @ LPU | Open to Opportunities",
    email: "bhavyabishnoi00029@gmail.com",
    phone: "+91 9509181035",
    phoneFormatted: "+91 95091 81035",
    github: "https://github.com/Bhavya-debug-alt",
    linkedin: "https://www.linkedin.com/in/bhavya-bishnoi-481908390",
    stats: [
      { value: "8.60", label: "CGPA @ LPU" },
      { value: "3+", label: "Featured Projects" },
      { value: "3", label: "Certifications" },
      { value: "100%", label: "Curriculum Focus" }
    ]
  },

  skills: [
    // Languages
    {
      id: "lang-cpp",
      name: "C / C++",
      category: "languages",
      icon: "⚙️",
      desc: "Object-oriented programming, classes, inheritance, polymorphism, templates, and DSA problem solving.",
      tags: ["C", "C++", "OOP", "DSA"]
    },
    {
      id: "lang-py",
      name: "Python",
      category: "languages",
      icon: "🐍",
      desc: "Scripting, NLP data pipelines, ML classification with scikit-learn, BERT, and algorithm implementation.",
      tags: ["Python", "NLP", "ML", "Saylor Certified"]
    },
    {
      id: "lang-sql",
      name: "SQL",
      category: "languages",
      icon: "📊",
      desc: "Relational database querying, schema design, table relationships, and data manipulation.",
      tags: ["SQL", "Relational DB", "Queries"]
    },

    // Web Development
    {
      id: "web-html",
      name: "HTML",
      category: "web",
      icon: "🌐",
      desc: "Semantic structure, responsive web layout elements, forms, and modern web page architecture.",
      tags: ["HTML5", "Semantic Markup", "Accessibility"]
    },
    {
      id: "web-css",
      name: "CSS",
      category: "web",
      icon: "🎨",
      desc: "Modern CSS layout models, Flexbox, CSS Grid, glassmorphism, responsive media queries, and animations.",
      tags: ["CSS3", "Flexbox", "Grid", "Animations"]
    },
    {
      id: "web-js",
      name: "JavaScript",
      category: "web",
      icon: "⚡",
      desc: "DOM manipulation, asynchronous JavaScript, event handling, dynamic UI rendering, and interactive components.",
      tags: ["JavaScript", "DOM", "ES6+", "Async"]
    },

    // Databases
    {
      id: "db-mysql",
      name: "MySQL",
      category: "databases",
      icon: "🐬",
      desc: "Relational database management, table normalization, indexing, joins, and ACID transactional integrity.",
      tags: ["MySQL", "RDBMS", "Joins", "Keys"]
    },
    {
      id: "db-plsql",
      name: "PL/SQL",
      category: "databases",
      icon: "📑",
      desc: "Procedural SQL extensions, stored procedures, triggers, control structures, and database functions.",
      tags: ["PL/SQL", "Procedures", "Triggers"]
    },
    {
      id: "db-mongodb",
      name: "MongoDB",
      category: "databases",
      icon: "🍃",
      desc: "NoSQL document-oriented database, collections, BSON documents, JSON querying, and schema-free modeling.",
      tags: ["MongoDB", "NoSQL", "Collections", "JSON"]
    },

    // Tools & Platforms
    {
      id: "tool-vscode",
      name: "VSCode",
      category: "tools",
      icon: "💻",
      desc: "Primary integrated development environment for C++, Python, and full-stack web engineering.",
      tags: ["VSCode", "IDE", "Debugging"]
    },
    {
      id: "tool-git",
      name: "Git & GitHub",
      category: "tools",
      icon: "🐙",
      desc: "Version control, branching, committing, merging, pull requests, repository management, and collaboration.",
      tags: ["Git", "GitHub", "Version Control"]
    },
    {
      id: "tool-excel",
      name: "Excel",
      category: "tools",
      icon: "📈",
      desc: "Data organization, spreadsheets, formulas, data analysis, and tabular computation.",
      tags: ["Excel", "Formulas", "Data Analysis"]
    },
    {
      id: "tool-powerbi",
      name: "Power BI",
      category: "tools",
      icon: "📊",
      desc: "Business intelligence, interactive reporting, dashboards, data modeling, and visual analytics.",
      tags: ["Power BI", "Data Viz", "BI Dashboards"]
    },

    // Core Concepts
    {
      id: "core-dsa",
      name: "Data Structures & Algorithms",
      category: "core",
      icon: "🧩",
      desc: "Arrays, linked lists, stacks, queues, trees, graphs, searching, sorting, recursion, and algorithm efficiency.",
      tags: ["Arrays", "Trees", "Graphs", "Sorting", "Searching"]
    },
    {
      id: "core-oops",
      name: "OOPS (Object-Oriented)",
      category: "core",
      icon: "🏗️",
      desc: "Classes, objects, constructors, encapsulation, inheritance, polymorphism, and abstraction in C++.",
      tags: ["Classes", "Inheritance", "Polymorphism", "Encapsulation"]
    },
    {
      id: "core-os",
      name: "Operating System",
      category: "core",
      icon: "🖥️",
      desc: "Processes, threads, CPU scheduling, synchronization, memory management, and file systems.",
      tags: ["Processes", "Threads", "Memory", "Scheduling"]
    },
    {
      id: "core-dbms",
      name: "DBMS",
      category: "core",
      icon: "🗄️",
      desc: "Database management concepts, ER modeling, relational algebra, transactions, and normalization.",
      tags: ["DBMS", "ER Model", "Normalization", "ACID"]
    },
    {
      id: "core-cn",
      name: "Computer Networks",
      category: "core",
      icon: "🌐",
      desc: "OSI model, TCP/IP stack, routing protocols, IP addressing, socket basics, and network layers.",
      tags: ["TCP/IP", "OSI Model", "Protocols", "Networking"]
    },

    // Soft Skills
    {
      id: "soft-skills",
      name: "Soft Skills & Leadership",
      category: "soft",
      icon: "🤝",
      desc: "Problem Solving, Teamwork & Collaboration, Adaptability, Communication, Leadership, and Quick Learning.",
      tags: ["Problem Solving", "Teamwork", "Leadership", "Communication"]
    }
  ],

  projects: [
    {
      id: "fake-news-nlp",
      title: "Fake News Detection Using NLP",
      subtitle: "Natural Language Processing & Machine Learning Classification",
      category: "ai",
      type: "NLP / Machine Learning",
      date: "Apr 2026",
      problem: "Identifying misleading and fraudulent textual information across news articles and media feeds.",
      solution: "Engineered an NLP classification pipeline comparing traditional TF-IDF models (Logistic Regression / SVM) against deep contextual BERT representations.",
      tech: ["Python", "NLP", "TF-IDF", "Logistic Regression", "SVM", "BERT"],
      github: "https://github.com/Bhavya-debug-alt",
      demo: "#",
      accentColor: "#a855f7",
      features: [
        "Compared TF-IDF with traditional ML classifiers (Logistic Regression & SVM) against fine-tuned BERT",
        "Evaluated classification performance with detailed Precision, Recall, and F1-score metrics",
        "Built an interactive and accessible web interface for direct user text verification",
        "Generated real-time confidence scores and probability breakdown for input articles"
      ],
      svgGraphic: `
        <svg viewBox="0 0 600 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="fnG" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#111d40"/>
              <stop offset="100%" stop-color="#070c1d"/>
            </linearGradient>
            <linearGradient id="bertGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#a855f7"/>
              <stop offset="100%" stop-color="#38bdf8"/>
            </linearGradient>
          </defs>
          <rect width="600" height="340" fill="url(#fnG)"/>
          <!-- Network nodes -->
          <g stroke="rgba(168,85,247,0.3)" stroke-width="1.5">
            <line x1="80" y1="170" x2="200" y2="100"/>
            <line x1="80" y1="170" x2="200" y2="240"/>
            <line x1="200" y1="100" x2="340" y2="130"/>
            <line x1="200" y1="240" x2="340" y2="210"/>
            <line x1="340" y1="130" x2="480" y2="170"/>
            <line x1="340" y1="210" x2="480" y2="170"/>
          </g>
          <circle cx="80" cy="170" r="12" fill="#38bdf8" filter="drop-shadow(0 0 10px #38bdf8)"/>
          <text x="80" y="174" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle">TEXT</text>
          
          <circle cx="200" cy="100" r="10" fill="#a855f7" filter="drop-shadow(0 0 8px #a855f7)"/>
          <text x="200" y="104" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="middle">TF-IDF</text>
          
          <circle cx="200" cy="240" r="10" fill="#6366f1" filter="drop-shadow(0 0 8px #6366f1)"/>
          <text x="200" y="244" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="middle">SVM</text>
          
          <circle cx="340" cy="130" r="12" fill="#a855f7" filter="drop-shadow(0 0 12px #a855f7)"/>
          <text x="340" y="134" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle">BERT</text>
          
          <circle cx="480" cy="170" r="14" fill="#10b981" filter="drop-shadow(0 0 14px #10b981)"/>
          <text x="480" y="174" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle">SCORE</text>

          <!-- Score Card -->
          <rect x="360" y="210" width="180" height="90" rx="10" fill="rgba(4,6,17,0.85)" stroke="rgba(168,85,247,0.4)" stroke-width="1.5"/>
          <text x="380" y="235" fill="#a855f7" font-family="monospace" font-size="11">F1-SCORE: 96.4%</text>
          <text x="380" y="258" fill="#38bdf8" font-family="monospace" font-size="10">PRECISION: 97.1%</text>
          <text x="380" y="280" fill="#10b981" font-family="monospace" font-size="10">RECALL: 95.8%</text>
        </svg>
      `
    },
    {
      id: "developer-portfolio",
      title: "Developer Portfolio Website",
      subtitle: "Personal Developer Showcase & 3D Interactive UI",
      category: "web",
      type: "Web Development",
      date: "Aug 2026",
      problem: "Creating a standout, modern digital identity to showcase academic achievements, projects, and technical skills.",
      solution: "Designed and developed a responsive personal developer portfolio website using HTML, CSS, and JavaScript with version control on Git/GitHub.",
      tech: ["HTML", "CSS", "JavaScript", "Git", "GitHub"],
      github: "https://github.com/Bhavya-debug-alt",
      demo: "#",
      accentColor: "#38bdf8",
      features: [
        "Designed and developed a personal developer portfolio website to showcase skills, projects, and achievements",
        "Created a responsive and modern user interface for presenting professional information cleanly",
        "Used Git and GitHub for project version control, repository maintenance, and development workflow",
        "Implemented interactive components, smooth scroll navigation, and accessible mobile layout"
      ],
      svgGraphic: `
        <svg viewBox="0 0 600 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pG" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#0b132b"/>
              <stop offset="100%" stop-color="#030611"/>
            </linearGradient>
          </defs>
          <rect width="600" height="340" fill="url(#pG)"/>
          <!-- Browser Window Mockup -->
          <rect x="80" y="50" width="440" height="240" rx="12" fill="rgba(11,19,43,0.85)" stroke="rgba(56,189,248,0.3)" stroke-width="1.5"/>
          <circle cx="110" cy="75" r="5" fill="#ef4444"/>
          <circle cx="125" cy="75" r="5" fill="#f59e0b"/>
          <circle cx="140" cy="75" r="5" fill="#10b981"/>
          <rect x="160" y="67" width="220" height="16" rx="8" fill="rgba(255,255,255,0.06)"/>
          <text x="175" y="79" fill="#64748b" font-family="monospace" font-size="9">https://bhavya-bishnoi.dev</text>
          
          <!-- Web content lines -->
          <text x="110" y="125" fill="#ffffff" font-family="sans-serif" font-weight="bold" font-size="18">BHAVYA BISHNOI</text>
          <text x="110" y="150" fill="#38bdf8" font-family="monospace" font-size="12">&lt;AI/ML &amp; Web Developer /&gt;</text>
          <rect x="110" y="175" width="100" height="28" rx="14" fill="rgba(99,102,241,0.3)" stroke="rgba(99,102,241,0.6)"/>
          <text x="132" y="193" fill="#ffffff" font-family="sans-serif" font-size="10">Projects</text>
          
          <rect x="225" y="175" width="90" height="28" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.15)"/>
          <text x="248" y="193" fill="#cbd5e1" font-family="sans-serif" font-size="10">Contact</text>
        </svg>
      `
    },
    {
      id: "cpp-dsa-oop",
      title: "C++ DSA & OOP Projects",
      subtitle: "Data Structures, Algorithms & Game Mechanics Exploration",
      category: "cpp",
      type: "C++ / Game Concepts",
      date: "Aug 2026",
      problem: "Deepening mastery of low-level memory efficiency, object-oriented software patterns, and 3D simulation concepts.",
      solution: "Implemented data structures and OOP patterns in C++, and explored game-development concepts, gameplay systems, and interactive mechanics using Unreal Engine 5.",
      tech: ["C++", "DSA", "OOP", "Unreal Engine 5"],
      github: "https://github.com/Bhavya-debug-alt",
      demo: "#",
      accentColor: "#10b981",
      features: [
        "Worked on game-development concepts and interactive game mechanics using Unreal Engine 5",
        "Explored gameplay systems, level design architecture, and event handling",
        "Implemented core C++ OOP architectures: inheritance hierarchies, polymorphism, and memory management",
        "Strengthened data structures and algorithms problem solving through structured C++ programming"
      ],
      svgGraphic: `
        <svg viewBox="0 0 600 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cppG" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#041814"/>
              <stop offset="100%" stop-color="#030611"/>
            </linearGradient>
          </defs>
          <rect width="600" height="340" fill="url(#cppG)"/>
          <!-- 3D Cube Wireframe representing Unreal / C++ -->
          <g stroke="rgba(16,185,129,0.4)" stroke-width="2" fill="none">
            <polygon points="300,70 420,130 300,190 180,130"/>
            <polygon points="180,130 300,190 300,270 180,210"/>
            <polygon points="420,130 300,190 300,270 420,210"/>
          </g>
          <circle cx="300" cy="130" r="16" fill="#10b981" filter="drop-shadow(0 0 14px #10b981)"/>
          <text x="300" y="135" fill="#ffffff" font-family="monospace" font-weight="bold" font-size="12" text-anchor="middle">C++</text>
          
          <rect x="80" y="60" width="130" height="55" rx="8" fill="rgba(11,19,43,0.85)" stroke="rgba(16,185,129,0.3)"/>
          <text x="95" y="85" fill="#10b981" font-family="monospace" font-size="10">UNREAL ENGINE 5</text>
          <text x="95" y="102" fill="#cbd5e1" font-family="sans-serif" font-size="9">Gameplay Systems</text>

          <rect x="390" y="220" width="130" height="55" rx="8" fill="rgba(11,19,43,0.85)" stroke="rgba(56,189,248,0.3)"/>
          <text x="405" y="245" fill="#38bdf8" font-family="monospace" font-size="10">DSA &amp; OOPS</text>
          <text x="405" y="262" fill="#cbd5e1" font-family="sans-serif" font-size="9">C++ Architecture</text>
        </svg>
      `
    }
  ],

  trainingAndEducation: [
    {
      period: "Since Aug 2025",
      type: "EDUCATION",
      role: "Bachelor of Technology — Computer Science and Engineering (AI and ML)",
      organization: "Lovely Professional University",
      location: "Phagwara, Punjab",
      score: "CGPA: 8.60",
      bullets: [
        "Major in Computer Science & Engineering with specialization in Artificial Intelligence and Machine Learning.",
        "Maintaining a strong academic record with a cumulative grade point average (CGPA) of 8.60.",
        "Coursework: Data Structures & Algorithms, OOPS, Operating Systems, DBMS, Computer Networks, Python, and C++."
      ]
    },
    {
      period: "Aug 2026 – Jan 2027",
      type: "TRAINING",
      role: "Data Structure and Algorithms Training",
      organization: "Academic Training & Problem Solving",
      location: "LPU Campus",
      bullets: [
        "Practiced core data structures including arrays, linked lists, stacks, queues, trees, and graphs.",
        "Implemented fundamental algorithms including searching, sorting, recursion, and problem-solving techniques.",
        "Strengthened programming and logical problem-solving skills through regular C++ practice."
      ]
    },
    {
      period: "Aug 2026 – Jan 2027",
      type: "TRAINING",
      role: "Object - Oriented Programming in C++ Training",
      organization: "Academic Training & Software Design",
      location: "LPU Campus",
      bullets: [
        "Practiced classes, objects, constructors, access modifiers, functions, inheritance, and polymorphism.",
        "Developed small programs to apply OOP concepts and improve code organization."
      ]
    },
    {
      period: "Apr 2022 – Mar 2024",
      type: "EDUCATION",
      role: "Intermediate (Class XII)",
      organization: "Nosegay Public School",
      location: "Sri Ganganagar, Rajasthan",
      score: "Percentage: 86%",
      bullets: [
        "Completed Senior Secondary Education with 86% aggregate percentage."
      ]
    },
    {
      period: "Apr 2021 – Mar 2022",
      type: "EDUCATION",
      role: "Matriculation (Class X)",
      organization: "Nosegay Public School",
      location: "Sri Ganganagar, Rajasthan",
      score: "Percentage: 92%",
      bullets: [
        "Completed Secondary School Examination with 92% aggregate percentage."
      ]
    }
  ],

  certificates: [
    {
      title: "Algo Arena 2.0 - Coding Competition",
      issuer: "Weinnova8 / TheEduCode",
      date: "Apr 2026",
      desc: "Competitive algorithmic coding competition testing problem-solving, data structures, and algorithmic speed.",
      icon: "🏆"
    },
    {
      title: "Introduction to Cyber Security",
      issuer: "Infosys",
      date: "Mar 2026",
      desc: "Foundational certification covering network security principles, threat analysis, and cybersecurity best practices.",
      icon: "🔒"
    },
    {
      title: "INT108: Python Programming",
      issuer: "Saylor Academy",
      date: "Jan 2026",
      desc: "Comprehensive coursework in Python programming, control flow, functions, data structures, and script development.",
      icon: "🐍"
    }
  ],

  achievements: [
    {
      title: "College Technical & Coding Events",
      issuer: "Lovely Professional University",
      desc: "Actively participated in university technical contests and coding competitions.",
      icon: "💻"
    },
    {
      title: "Academic Projects in C++ & Web",
      issuer: "Academic Portfolio",
      desc: "Completed multiple practical projects applying C++ object-oriented paradigms and modern web technologies.",
      icon: "⚙️"
    },
    {
      title: "Hackathons & Technical Teamwork",
      issuer: "Hackathons",
      desc: "Participated in hackathons and collaborative team-based technical building challenges.",
      icon: "🚀"
    },
    {
      title: "Cyber Awareness Community Project",
      issuer: "Community Development",
      desc: "Completed a dedicated community development project focused on spreading cybersecurity and digital safety awareness.",
      icon: "🛡️"
    },
    {
      title: "Workshops & Continuous Learning",
      issuer: "Technical Workshops",
      desc: "Actively participated in hands-on workshops and technical skill-building learning activities.",
      icon: "📚"
    }
  ]
};
