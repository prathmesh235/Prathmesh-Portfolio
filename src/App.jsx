import React, { useState, useEffect, useRef } from "react";
import {
  Sun,
  Moon,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  FileText,
  ExternalLink,
  Server,
  Database,
  Award,
  Briefcase,
  GraduationCap,
  Send,
  Menu,
  X,
  Sparkles,
  Layers,
  Compass,
  Hospital,
  Tractor,
  Music,
  Camera,
  HelpCircle,
  Globe,
  ShieldCheck,
  Rocket,
  GitBranch,
  Layout,
  Play,
  CheckCircle2
} from "lucide-react";
import profileImg from "./assets/profile.jpg";
import wanderlyImg from "./assets/wanderly.png";
import pumpImg from "./assets/pump1.png";
import "./styles.css";

// Reusable Scroll Reveal Component
function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = ""
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`df-reveal df-reveal-${direction} ${
        isVisible ? "is-visible" : ""
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive states
  const [activeSkillTab, setActiveSkillTab] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState("Java");
  const [activeCodeFile, setActiveCodeFile] = useState("Developer.java");
  const [activeProjectFilter, setActiveProjectFilter] = useState("All");
  const [previewProject, setPreviewProject] = useState(null);

  // Intro Splash Timer
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const skillCategories = ["All", "Frontend", "Backend", "Database & Tools"];

  const techSkills = [
    {
      name: "Java",
      category: "Backend",
      tag: "Core & OOP",
      detail:
        "Object-Oriented Programming, Collections, Exception Handling, and clean backend architecture."
    },
    {
      name: "Spring Boot",
      category: "Backend",
      tag: "REST & Security",
      detail:
        "Building scalable RESTful APIs, Spring MVC, Dependency Injection, and Role-Based Authentication."
    },
    {
      name: "React",
      category: "Frontend",
      tag: "SPA & Hooks",
      detail:
        "Component-driven UI development with React Hooks, Vite, and interactive state management."
    },
    {
      name: "JavaScript (ES6+)",
      category: "Frontend",
      tag: "Dynamic Web",
      detail:
        "Async/Await, Fetch API, form validation, DOM manipulation, and modern ES6+ features."
    },
    {
      name: "REST APIs",
      category: "Backend",
      tag: "JSON / HTTP",
      detail:
        "Designing clean CRUD endpoints and integrating React frontends with Spring Boot services."
    },
    {
      name: "MySQL",
      category: "Database & Tools",
      tag: "RDBMS & SQL",
      detail:
        "Relational schema design, 3NF normalization, complex joins, and query optimization."
    },
    {
      name: "JDBC",
      category: "Backend",
      tag: "DB Connectivity",
      detail:
        "Connecting Java applications directly with MySQL databases using PreparedStatement."
    },
    {
      name: "HTML5 & CSS3",
      category: "Frontend",
      tag: "Responsive UI",
      detail:
        "Semantic HTML, CSS Grid, Flexbox, custom properties, and mobile-first layouts."
    },
    {
      name: "Bootstrap",
      category: "Frontend",
      tag: "UI Framework",
      detail:
        "Rapid responsive interface building using Bootstrap grid and utility components."
    },
    {
      name: "Git & GitHub",
      category: "Database & Tools",
      tag: "Version Control",
      detail:
        "Branching, commits, pull requests, and continuous deployment via Vercel & GitHub Pages."
    },
    {
      name: "Postman",
      category: "Database & Tools",
      tag: "API Testing",
      detail:
        "Testing REST endpoints, auth headers, status codes, and JSON payloads."
    }
  ];

  const filteredSkills =
    activeSkillTab === "All"
      ? techSkills
      : techSkills.filter((s) => s.category === activeSkillTab);

  const activeSkillObj =
    techSkills.find((s) => s.name === selectedSkill) || techSkills[0];

  const codeSnippets = {
    "Developer.java": `public class PrathmeshPanmand {
  String role = "Java Full Stack Developer";
  String internAt = "TechnoSignia, Pune";
  String education = "BCA (Science) - SPPU";
  boolean openToOpportunities = true;

  public String buildSolution() {
    return "Scalable React + Spring Boot Apps";
  }
}`,
    "TechStack.java": `import java.util.List;

public class TechStack {
  List<String> frontend = List.of("React", "JS", "HTML5", "CSS3");
  List<String> backend  = List.of("Java", "Spring Boot", "JDBC");
  List<String> database = List.of("MySQL");
  List<String> tools    = List.of("Git", "GitHub", "Postman");
}`
  };

  const workflowPillars = [
    {
      title: "Frontend Engineering",
      subtitle: "React, JavaScript, HTML5, CSS3 & Bootstrap",
      desc: "Crafting responsive, mobile-first interfaces with interactive components, clean typography, and smooth user journeys.",
      icon: <Layout size={24} />
    },
    {
      title: "Backend & REST APIs",
      subtitle: "Java, Spring Boot & JDBC",
      desc: "Developing modular backend services, role-based access control, and structured RESTful endpoints.",
      icon: <ShieldCheck size={24} />
    },
    {
      title: "Database Architecture",
      subtitle: "MySQL & Relational Modeling",
      desc: "Designing normalized schemas, managing entity relationships, and ensuring reliable data persistence.",
      icon: <Database size={24} />
    },
    {
      title: "Testing & Cloud Deploy",
      subtitle: "Postman, Git, GitHub & Vercel",
      desc: "Verifying API contracts with Postman and shipping production builds via Git workflows to Vercel & GitHub Pages.",
      icon: <Rocket size={24} />
    }
  ];

  const projects = [
    {
      title: "StockFlow – Inventory Management System",
      category: "Full Stack",
      icon: <Database size={20} />,
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      isLogoImage: false,
      tech: ["React.js", "Java", "Spring Boot", "REST APIs", "TiDB Cloud"],
      description:
        "Full-stack inventory management system for managing products, categories, suppliers, stock operations, and inventory tracking with a cloud-hosted database.",
      highlights: [
        "Product, category, and supplier management with admin authentication",
        "Stock In, Stock Out, movement history, and quantity validation",
        "Spring Boot REST APIs integrated with React and TiDB Cloud",
        "Frontend and backend deployed using Vercel and Render"
      ],
      github:
        "https://github.com/prathmesh235/Technosignia-Internship/tree/main/inventory-management",
      live: "https://inventory-management-dusky-ten.vercel.app/",
      isExternalLive: true
    },
    {
      title: "Wanderly – Smart Travel & Tourism Portal",
      category: "Full Stack",
      icon: <Compass size={20} />,
      image: wanderlyImg,
      isLogoImage: true,
      tech: ["React.js", "Java", "Spring Boot", "REST APIs", "MySQL"],
      description:
        "Full-stack travel and tourism platform enabling users to explore destinations, compare tour packages, search trips by budget, save favorites, and submit travel inquiries.",
      highlights: [
        "Destination explorer with budget-based filtering and package comparison",
        "Wishlist / favorite destination saving and structured travel inquiry submission",
        "React.js frontend integrated with Java Spring Boot REST APIs and MySQL"
      ],
      github:
        "https://github.com/prathmesh235/Technosignia-Internship/tree/main/smart-travel-portal",
      live:
        "https://github.com/prathmesh235/Technosignia-Internship/tree/main/smart-travel-portal",
      isExternalLive: false
    },
    {
      title: "AI Smart Hospital Management System",
      category: "Full Stack",
      icon: <Hospital size={20} />,
      image:
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
      isLogoImage: false,
      tech: ["React.js", "Spring Boot", "Java", "MySQL"],
      description:
        "Web-based healthcare platform featuring Admin, Doctor, and Patient modules with appointment booking, medical records, prescriptions, billing, and role-based authentication.",
      highlights: [
        "Separate role-based dashboards for Admin, Doctor, and Patient login",
        "Digital appointment scheduling, prescriptions, medical history, and billing",
        "RESTful backend powered by Spring Boot and MySQL relational database"
      ],
      github:
        "https://github.com/AI-Hospital-Team/Ai-Powered-Smart-Hospital-Management-System",
      live:
        "https://ai-hospital-team.github.io/Ai-Powered-Smart-Hospital-Management-System/",
      isExternalLive: true
    },
    {
      title: "JRB Pump Manufacture — BCA Motorwala",
      category: "Frontend",
      icon: <Tractor size={20} />,
      image: pumpImg,
      isLogoImage: false,
      tech: ["HTML5", "CSS3", "JavaScript", "WhatsApp API", "GitHub Pages"],
      description:
        "Responsive Agri-Tech business and creator portfolio serving 43.4K+ farmers across Maharashtra with smart WhatsApp lead validation, 6 service offerings, and a custom lightbox gallery.",
      highlights: [
        "Smart WhatsApp lead integration auto-formatting motor HP/phase inquiries",
        "Showcased 6 core agricultural pump, copper rewinding & borewell offerings",
        "Custom modal lightbox gallery with responsive grid & editorial typography"
      ],
      github: "https://github.com/prathmesh235?tab=repositories&q=JRB",
      live: "https://prathmesh235.github.io/JRB-Pump-Manufacture/",
      isExternalLive: true
    },
    {
      title: "Spotify Clone – Music Streaming UI",
      category: "Frontend",
      icon: <Music size={20} />,
      image:
        "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&w=800&q=80",
      isLogoImage: false,
      tech: ["HTML5", "CSS3", "Flexbox & Grid", "Responsive UI"],
      description:
        "Spotify-inspired music streaming web interface built with pure HTML and CSS, focusing on modern dark UI layout, sidebar navigation, playlist cards, and player controls.",
      highlights: [
        "Pixel-accurate dark theme layout with sticky sidebar and bottom music player",
        "Responsive playlist & album card grids built with CSS Flexbox and Grid",
        "Smooth hover transitions and clean typography hierarchy"
      ],
      github: "https://github.com/prathmesh235?tab=repositories&q=Spotify",
      live: "https://spotify-clonehdvkavfgwyo3yoqdvhqk.netlify.app/",
      isExternalLive: true
    },
    {
      title: "Photography Page Sidebar Menu",
      category: "Frontend",
      icon: <Camera size={20} />,
      image:
        "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=800&q=80",
      isLogoImage: false,
      tech: ["HTML5", "CSS3", "Glassmorphism", "UI Design"],
      description:
        "Creative photography portfolio mini-project showcasing an interactive collapsible sidebar navigation menu with smooth CSS transitions and clean visual hierarchy.",
      highlights: [
        "Collapsible glassmorphic sidebar menu built with pure HTML & CSS",
        "Smooth slide-in/out drawer animation and social media footer bar",
        "Full-screen photography backdrop with balanced contrast"
      ],
      github: "https://github.com/prathmesh235?tab=repositories&q=Photography",
      live: "https://genuine-figolla-614aaespotifyefhbvjlw.netlify.app/",
      isExternalLive: true
    },
    {
      title: "Interactive Quiz Application",
      category: "Frontend",
      icon: <HelpCircle size={20} />,
      image:
        "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=800&q=80",
      isLogoImage: false,
      tech: ["HTML5", "CSS3", "JavaScript"],
      description:
        "Responsive web-based quiz app featuring dynamic question rendering, instant answer validation, real-time score calculation, and mobile-friendly interface.",
      highlights: [
        "Dynamic question bank rendering with instant right/wrong visual feedback",
        "Automated score calculation and detailed final result summary",
        "Mobile-first responsive layout optimized for desktop and smartphones"
      ],
      github: "https://github.com/prathmesh235?tab=repositories&q=Quiz",
      live: "https://benevolent-blini-7206cf.netlify.app/",
      isExternalLive: true
    },
    {
      title: "Developer Portfolio Website",
      category: "Full Stack",
      icon: <Globe size={20} />,
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      isLogoImage: false,
      tech: ["React", "Vite", "CSS3", "Vercel"],
      description:
        "Interactive personal developer portfolio showcasing full-stack projects, technical toolkit, education, and certifications with light/dark theme switching.",
      highlights: [
        "Interactive skill filter tabs and live code snippet switcher",
        "Responsive project showcase with category filters and dark/light mode",
        "Deployed continuously on Vercel via GitHub CI/CD"
      ],
      github: "https://github.com/prathmesh235/Prathmesh-Portfolio",
      live: "https://prathmesh-portfolio-three.vercel.app/",
      isExternalLive: true
    }
  ];

  const projectCategories = ["All", "Full Stack", "Frontend"];

  const filteredProjects =
    activeProjectFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeProjectFilter);

  const certifications = [
    {
      title: "Walmart USA – Advanced Software Engineering",
      issuer: "Forage Job Simulation",
      date: "Jul 2026",
      desc: "Completed a software engineering simulation focused on Java development, data structures, and system problem-solving.",
      link: "https://www.linkedin.com/in/prathmesh-panmand"
    },
    {
      title: "Agentic AI Starter",
      issuer: "AI Learning Program",
      date: "May 2026",
      desc: "Gained hands-on understanding of AI agents, prompt engineering, and workflow automation concepts.",
      link: "https://www.linkedin.com/in/prathmesh-panmand"
    },
    {
      title: "Full Stack Developer Workshop",
      issuer: "GUVI – HCL",
      date: "Aug 2025",
      desc: "Covered full-stack web development fundamentals and collaborative Git/GitHub version control workflows.",
      link: "https://www.linkedin.com/in/prathmesh-panmand"
    }
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  const getCategoryIcon = (category) => {
    if (category === "Frontend") return <Layers size={16} />;
    if (category === "Backend") return <Server size={16} />;
    return <Database size={16} />;
  };

  if (showSplash) {
    return (
      <div className="df-splash-screen">
        <div className="df-splash-content">
          <div className="df-splash-logo">
            <span className="df-bracket">&lt;</span>
            <span>Prathmesh Panmand</span>
            <span className="df-bracket">/&gt;</span>
          </div>
          <div className="df-splash-bar">
            <div className="df-splash-progress" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="df-app">
      {/* Glassmorphic Sticky Navbar */}
      <header className="df-header">
        <div className="df-container df-nav">
          <a href="#home" className="df-logo">
            <span className="df-bracket">&lt;</span>
            <span className="df-logo-name">Prathmesh Panmand</span>
            <span className="df-bracket">/&gt;</span>
          </a>

          <nav className={`df-nav-links ${mobileMenuOpen ? "open" : ""}`}>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#achievements" onClick={closeMenu}>Certifications</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <button
              className="df-theme-btn"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Theme"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </nav>

          <button
            className="df-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <main>
        {/* Hero / Greeting Section */}
        <section id="home" className="df-section df-hero">
          <div className="df-container df-hero-grid">
            <Reveal direction="right" delay={50}>
              <div className="df-hero-text">
                <div className="df-availability-pill">
                  <span className="df-pulse-dot" /> Open to Full Stack &amp; Java Internships
                </div>

                <h1 className="df-hero-title">
                  Hi all, I&apos;m Prathmesh <span className="df-wave">👋</span>
                </h1>
                <p className="df-hero-subtitle">
                  Aspiring <strong>Full Stack Developer</strong> 🚀 skilled in{" "}
                  <strong>Java, Spring Boot, React, JavaScript, and MySQL</strong>.
                  Passionate about building full-stack web applications with REST
                  APIs and role-based authentication.
                </p>

                <div className="df-socials">
                  <a
                    href="https://github.com/prathmesh235"
                    target="_blank"
                    rel="noreferrer"
                    className="df-social-icon github"
                    aria-label="GitHub"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/prathmesh-panmand"
                    target="_blank"
                    rel="noreferrer"
                    className="df-social-icon linkedin"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="mailto:prathmeshpanmand23@gmail.com"
                    className="df-social-icon gmail"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a>
                </div>

                <div className="df-hero-btns">
                  <a href="#projects" className="df-btn df-btn-primary">
                    Explore Projects
                  </a>
                  <a
                    href="/Prathmesh_Panmand_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="df-btn df-btn-outline"
                  >
                    <FileText size={18} /> See My Resume
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={180}>
              <div className="df-hero-visual">
                <div className="df-avatar-ring">
                  <img
                    src={profileImg}
                    alt="Prathmesh Panmand"
                    className="df-avatar"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Interactive What I Do & Skills Section */}
        <section id="skills" className="df-section df-section-alt">
          <div className="df-container">
            <div className="df-skills-grid">
              <Reveal direction="right" delay={80}>
                <div className="df-skills-left">
                  <div className="df-code-card">
                    <div className="df-code-header">
                      <div className="df-dots">
                        <span className="dot red" />
                        <span className="dot yellow" />
                        <span className="dot green" />
                      </div>
                      <div className="df-code-tabs">
                        {Object.keys(codeSnippets).map((fileName) => (
                          <button
                            key={fileName}
                            className={`df-code-tab ${
                              activeCodeFile === fileName ? "active" : ""
                            }`}
                            onClick={() => setActiveCodeFile(fileName)}
                          >
                            {fileName}
                          </button>
                        ))}
                      </div>
                    </div>
                    <pre className="df-code-body">
                      {codeSnippets[activeCodeFile]}
                    </pre>
                  </div>

                  <div className="df-skill-spotlight">
                    <div className="df-spotlight-top">
                      <span className="df-spotlight-badge">
                        <Sparkles size={14} /> Active Skill Focus
                      </span>
                      <span className="df-spotlight-category">
                        {activeSkillObj.category}
                      </span>
                    </div>
                    <h4>
                      {activeSkillObj.name}{" "}
                      <span className="df-spotlight-tag">({activeSkillObj.tag})</span>
                    </h4>
                    <p>{activeSkillObj.detail}</p>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="left" delay={140}>
                <div className="df-skills-right">
                  <h2 className="df-section-title">What I Do</h2>
                  <p className="df-section-tagline">
                    CLICK OR HOVER ANY SKILL TO EXPLORE MY FULL-STACK TOOLKIT
                  </p>

                  <div className="df-filter-tabs">
                    {skillCategories.map((cat) => (
                      <button
                        key={cat}
                        className={`df-filter-btn ${
                          activeSkillTab === cat ? "active" : ""
                        }`}
                        onClick={() => setActiveSkillTab(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="df-skill-cards-grid">
                    {filteredSkills.map((skill, idx) => {
                      const isSelected = selectedSkill === skill.name;
                      return (
                        <button
                          type="button"
                          key={skill.name}
                          onClick={() => setSelectedSkill(skill.name)}
                          onMouseEnter={() => setSelectedSkill(skill.name)}
                          style={{ animationDelay: `${idx * 45}ms` }}
                          className={`df-skill-tile df-pop-item ${
                            isSelected ? "selected" : ""
                          }`}
                        >
                          <div className="df-skill-tile-head">
                            <span className="df-skill-icon">
                              {getCategoryIcon(skill.category)}
                            </span>
                            <span className="df-skill-sub">{skill.tag}</span>
                          </div>
                          <div className="df-skill-name">{skill.name}</div>
                        </button>
                      );
                    })}
                  </div>

                  <ul className="df-do-list">
                    <li>
                      ⚡ Develop responsive Front-End interfaces using React,
                      JavaScript, Bootstrap, HTML5 &amp; CSS3
                    </li>
                    <li>
                      ⚡ Build secure Back-End REST APIs and role-based
                      authentication using Java, Spring Boot &amp; JDBC
                    </li>
                    <li>
                      ⚡ Design relational databases in MySQL and verify API
                      endpoints with Postman
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>

            <div className="df-workflow-section">
              <Reveal direction="up">
                <h2 className="df-section-title">How I Build Applications</h2>
                <p className="df-section-tagline">
                  END-TO-END FULL-STACK DEVELOPMENT ARCHITECTURE &amp; WORKFLOW
                </p>
              </Reveal>
              <div className="df-workflow-grid">
                {workflowPillars.map((pillar, index) => (
                  <Reveal
                    key={pillar.title}
                    direction="up"
                    delay={index * 110}
                    className="df-reveal-stretch"
                  >
                    <div className="df-workflow-card">
                      <div className="df-workflow-icon">{pillar.icon}</div>
                      <h3>{pillar.title}</h3>
                      <span className="df-workflow-sub">{pillar.subtitle}</span>
                      <p>{pillar.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education & Experience Split Grid */}
        <section id="experience" className="df-section">
          <div className="df-container df-edu-exp-grid">
            <Reveal direction="right" delay={60} className="df-reveal-stretch">
              <div>
                <h2 className="df-section-title">Education</h2>
                <p className="df-section-tagline">ACADEMIC BACKGROUND</p>
                <div className="df-edu-card">
                  <div className="df-edu-icon">
                    <GraduationCap size={30} />
                  </div>
                  <div className="df-edu-content">
                    <h3>Samarth College of Computer Science, Belhe</h3>
                    <h4>Bachelor of Computer Applications (BCA - Science)</h4>
                    <p className="df-muted">
                      Savitribai Phule Pune University (SPPU) &bull; 2024 – 2027
                    </p>
                    <div className="df-sgpa-badge">Sem 4 SGPA: 8.45</div>
                    <p className="df-edu-desc">
                      Focused on Object-Oriented Programming in Java, Data Structures,
                      Relational Database Management Systems (MySQL), and Full-Stack Web
                      Technologies.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={150} className="df-reveal-stretch">
              <div>
                <h2 className="df-section-title">Work Experience</h2>
                <p className="df-section-tagline">INTERNSHIP &amp; INDUSTRY TRAINING</p>
                <div className="df-exp-card">
                  <div className="df-exp-banner">
                    <span>TechnoSignia Software Training Institute</span>
                  </div>
                  <div className="df-exp-badge">
                    <Briefcase size={24} />
                  </div>
                  <div className="df-exp-body">
                    <h3>Java Full Stack Intern</h3>
                    <p className="df-exp-date">Oct 2026 – Present &bull; Pune, Maharashtra</p>
                    <p className="df-exp-desc">
                      Selected for a 3-month Java Full Stack internship through a
                      competitive interview process (selection confirmed on 8 October 2026).
                    </p>
                    <ul>
                      <li>Developing full-stack web applications with Java, Spring Boot, React &amp; MySQL.</li>
                      <li>Building RESTful APIs and implementing end-to-end backend-frontend integration.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="df-section df-section-alt">
          <div className="df-container">
            <Reveal direction="up">
              <div className="df-projects-header">
                <div>
                  <h2 className="df-section-title">Projects</h2>
                  <p className="df-section-tagline">
                    FULL-STACK &amp; FRONTEND PROJECTS WITH LIVE LINKS &amp; SOURCE REPOS
                  </p>
                </div>

                <div className="df-filter-tabs">
                  {projectCategories.map((cat) => (
                    <button
                      key={cat}
                      className={`df-filter-btn ${
                        activeProjectFilter === cat ? "active" : ""
                      }`}
                      onClick={() => setActiveProjectFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="df-cards-grid">
              {filteredProjects.map((proj, index) => (
                <Reveal
                  key={proj.title}
                  direction="up"
                  delay={(index % 3) * 120}
                  className="df-reveal-stretch"
                >
                  <div className="df-card df-project-card">
                    <div>
                      <div
                        className={`df-project-media ${
                          proj.isLogoImage ? "df-project-media-logo" : ""
                        }`}
                      >
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className={`df-project-img ${
                            proj.isLogoImage ? "df-project-img-contain" : ""
                          }`}
                          loading="lazy"
                        />
                        {!proj.isLogoImage && (
                          <div className="df-project-img-overlay" />
                        )}
                        <div className="df-project-floating-icon">
                          {proj.icon}
                        </div>
                      </div>

                      <div className="df-project-content">
                        <h3>{proj.title}</h3>
                        <p>{proj.description}</p>
                      </div>
                    </div>

                    <div className="df-project-footer">
                      <div className="df-card-tags">
                        {proj.tech.map((t) => (
                          <span key={t} className="df-tag">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="df-card-links">
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noreferrer"
                          className="df-link-repo"
                        >
                          <Github size={16} /> GitHub Repo
                        </a>

                        {proj.isExternalLive ? (
                          <a
                            href={proj.live}
                            target="_blank"
                            rel="noreferrer"
                            className="df-link-live"
                          >
                            <ExternalLink size={16} /> Live Link
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPreviewProject(proj)}
                            className="df-link-live df-link-btn"
                          >
                            <Play size={15} /> Live Preview
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal direction="up" delay={120}>
              <div className="df-center-cta">
                <a
                  href="https://github.com/prathmesh235?tab=repositories"
                  target="_blank"
                  rel="noreferrer"
                  className="df-btn df-btn-primary"
                >
                  <GitBranch size={18} /> View All Repositories on GitHub
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="achievements" className="df-section">
          <div className="df-container">
            <Reveal direction="up">
              <h2 className="df-section-title">Certifications 🏆</h2>
              <p className="df-section-tagline">
                CERTIFICATIONS AND SOFTWARE ENGINEERING SIMULATIONS COMPLETED
              </p>
            </Reveal>

            <div className="df-cards-grid">
              {certifications.map((cert, index) => (
                <Reveal
                  key={cert.title}
                  direction="up"
                  delay={index * 120}
                  className="df-reveal-stretch"
                >
                  <div className="df-card df-cert-card">
                    <div>
                      <div className="df-card-top">
                        <div className="df-project-icon-box">
                          <Award size={24} />
                        </div>
                        <span className="df-status-badge">{cert.date}</span>
                      </div>
                      <h3>{cert.title}</h3>
                      <p className="df-cert-issuer">{cert.issuer}</p>
                      <p>{cert.desc}</p>
                    </div>
                    <div className="df-card-links">
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noreferrer"
                        className="df-link-live"
                      >
                        <ExternalLink size={16} /> View Credential on LinkedIn
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="df-section">
          <div className="df-container">
            <Reveal direction="up">
              <div className="df-contact-box">
                <div className="df-contact-info">
                  <h2 className="df-section-title">Reach Out to Me!</h2>
                  <p className="df-section-tagline">
                    DISCUSS A PROJECT OR INTERNSHIP OPPORTUNITY? MY INBOX IS OPEN FOR ALL.
                  </p>

                  <div className="df-contact-details">
                    <p>
                      <MapPin size={18} /> Parner, Ahilyanagar, Maharashtra, India
                    </p>
                    <p>
                      <Phone size={18} />{" "}
                      <a href="tel:+918378895047">+91 8378895047</a>
                    </p>
                    <p>
                      <Mail size={18} />{" "}
                      <a href="mailto:prathmeshpanmand23@gmail.com">
                        prathmeshpanmand23@gmail.com
                      </a>
                    </p>
                  </div>

                  <div className="df-hireable">
                    Open for opportunities: <strong>Yes</strong>
                  </div>

                  <div className="df-socials">
                    <a
                      href="https://github.com/prathmesh235"
                      target="_blank"
                      rel="noreferrer"
                      className="df-social-icon github"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/prathmesh-panmand"
                      target="_blank"
                      rel="noreferrer"
                      className="df-social-icon linkedin"
                    >
                      <Linkedin size={20} />
                    </a>
                    <a
                      href="mailto:prathmeshpanmand23@gmail.com"
                      className="df-social-icon gmail"
                    >
                      <Mail size={20} />
                    </a>
                  </div>
                </div>

                <div className="df-contact-action">
                  <a
                    href="mailto:prathmeshpanmand23@gmail.com?subject=Opportunity%20for%20Prathmesh%20Panmand"
                    className="df-btn df-btn-primary"
                  >
                    <Send size={18} /> Say Hello via Email
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Interactive Project Live Preview Modal */}
      {previewProject && (
        <div
          className="df-modal-backdrop"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="df-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="df-modal-header">
              <div className="df-modal-title-wrap">
                <span className="df-project-icon-box">
                  {previewProject.icon}
                </span>
                <div>
                  <h3>{previewProject.title}</h3>
                </div>
              </div>
              <button
                className="df-modal-close"
                onClick={() => setPreviewProject(null)}
                aria-label="Close Preview"
              >
                <X size={20} />
              </button>
            </div>

            <img
              src={previewProject.image}
              alt={previewProject.title}
              className="df-modal-img"
            />

            <p className="df-modal-desc">{previewProject.description}</p>

            <h4 className="df-modal-subhead">Key Features &amp; Architecture</h4>
            <ul className="df-modal-list">
              {previewProject.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} className="df-accent-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="df-card-tags">
              {previewProject.tech.map((t) => (
                <span key={t} className="df-tag">
                  {t}
                </span>
              ))}
            </div>

            <div className="df-modal-actions">
              <a
                href={previewProject.github}
                target="_blank"
                rel="noreferrer"
                className="df-btn df-btn-outline"
              >
                <Github size={18} /> Open GitHub Repo
              </a>
              <a
                href={previewProject.live}
                target="_blank"
                rel="noreferrer"
                className="df-btn df-btn-primary"
              >
                <ExternalLink size={18} /> Open Live URL
              </a>
            </div>
          </div>
        </div>
      )}

      <footer className="df-footer">
        <p>Made with ❤️ by Prathmesh Panmand</p>
      </footer>
    </div>
  );
}