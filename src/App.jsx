import React, { useState, useEffect } from "react";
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
  Layout
} from "lucide-react";
import profileImg from "./assets/profile.jpg";
import "./styles.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive states
  const [activeSkillTab, setActiveSkillTab] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState("Java");
  const [activeCodeFile, setActiveCodeFile] = useState("Developer.java");
  const [activeProjectFilter, setActiveProjectFilter] = useState("All");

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

  // Replaced Percentage Bars with Development Architecture & Workflow Cards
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
      title: "Wanderly – Smart Travel & Tourism Portal",
      category: "Full Stack",
      status: "Nov 2026 – Present",
      icon: <Compass size={24} />,
      tech: ["React.js", "Java", "Spring Boot", "REST APIs", "MySQL"],
      description:
        "Full-stack travel and tourism platform enabling users to explore destinations, compare tour packages, search trips by budget, save favorites, and submit travel inquiries.",
      github: "https://github.com/prathmesh235",
      live: "https://github.com/prathmesh235"
    },
    {
      title: "AI Smart Hospital Management System",
      category: "Full Stack",
      status: "Aug 2026 – Nov 2026",
      icon: <Hospital size={24} />,
      tech: ["React.js", "Spring Boot", "Java", "MySQL"],
      description:
        "Web-based healthcare platform featuring Admin, Doctor, and Patient modules with appointment booking, medical records, prescriptions, billing, and role-based authentication.",
      github: "https://github.com/prathmesh235",
      live: "https://github.com/prathmesh235"
    },
    {
      title: "JRB Pump Manufacture — BCA Motorwala",
      category: "Frontend",
      status: "Nov 2026",
      icon: <Tractor size={24} />,
      tech: ["HTML5", "CSS3", "JavaScript", "WhatsApp API", "GitHub Pages"],
      description:
        "Responsive Agri-Tech business and creator portfolio serving 43.4K+ farmers across Maharashtra with smart WhatsApp lead validation, 6 service offerings, and a custom lightbox gallery.",
      github: "https://github.com/prathmesh235",
      live: "https://github.com/prathmesh235"
    },
    {
      title: "Spotify Clone – Music Streaming UI",
      category: "Frontend",
      status: "Feb 2026",
      icon: <Music size={24} />,
      tech: ["HTML5", "CSS3", "Flexbox & Grid", "Responsive UI"],
      description:
        "Spotify-inspired music streaming web interface built with pure HTML and CSS, focusing on modern dark UI layout, sidebar navigation, playlist cards, and player controls.",
      github: "https://github.com/prathmesh235",
      live: "https://github.com/prathmesh235"
    },
    {
      title: "Photography Page Sidebar Menu",
      category: "Frontend",
      status: "Jan 2026 – Feb 2026",
      icon: <Camera size={24} />,
      tech: ["HTML5", "CSS3", "Glassmorphism", "UI Design"],
      description:
        "Creative photography portfolio mini-project showcasing an interactive collapsible sidebar navigation menu with smooth CSS transitions and clean visual hierarchy.",
      github: "https://github.com/prathmesh235",
      live: "https://github.com/prathmesh235"
    },
    {
      title: "Interactive Quiz Application",
      category: "Frontend",
      status: "Jun 2026 – Jul 2026",
      icon: <HelpCircle size={24} />,
      tech: ["HTML5", "CSS3", "JavaScript"],
      description:
        "Responsive web-based quiz app featuring dynamic question rendering, instant answer validation, real-time score calculation, and mobile-friendly interface.",
      github: "https://github.com/prathmesh235",
      live: "https://github.com/prathmesh235"
    },
    {
      title: "Developer Portfolio Website",
      category: "Full Stack",
      status: "Sep 2026 – Live",
      icon: <Globe size={24} />,
      tech: ["React", "Vite", "CSS3", "Vercel"],
      description:
        "Interactive personal developer portfolio showcasing full-stack projects, technical toolkit, education, and certifications with light/dark theme switching.",
      github: "https://github.com/prathmesh235/Prathmesh-Portfolio",
      live: "https://prathmesh-portfolio-three.vercel.app/"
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

  return (
    <div className="df-app">
      {/* Navbar */}
      <header className="df-header">
        <div className="df-container df-nav">
          <a href="#home" className="df-logo">
            <span className="df-bracket">&lt;</span>
            <span className="df-logo-name">Prathmesh Panmand</span>
            <span className="df-bracket">/&gt;</span>
          </a>

          <nav className={`df-nav-links ${mobileMenuOpen ? "open" : ""}`}>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#experience" onClick={closeMenu}>Work Experience</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#achievements" onClick={closeMenu}>Certifications</a>
            <a href="#contact" onClick={closeMenu}>Contact Me</a>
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
            <div className="df-hero-text">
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
                <a href="#contact" className="df-btn df-btn-primary">
                  Contact Me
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

            <div className="df-hero-visual">
              <div className="df-avatar-ring">
                <img
                  src={profileImg}
                  alt="Prathmesh Panmand"
                  className="df-avatar"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive What I Do & Skills Section */}
        <section id="skills" className="df-section">
          <div className="df-container">
            <div className="df-skills-grid">
              {/* Interactive Code Card & Skill Spotlight */}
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

                {/* Live Selected Skill Spotlight Box (Without Percentage) */}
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

              {/* Right Side Interactive Skills Matrix */}
              <div className="df-skills-right">
                <h2 className="df-section-title">What I Do</h2>
                <p className="df-section-tagline">
                  CLICK OR HOVER ANY SKILL TO EXPLORE MY FULL-STACK TOOLKIT
                </p>

                {/* Category Filter Tabs */}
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

                {/* Interactive Skill Cards Grid (No Percentage) */}
                <div className="df-skill-cards-grid">
                  {filteredSkills.map((skill) => {
                    const isSelected = selectedSkill === skill.name;
                    return (
                      <button
                        type="button"
                        key={skill.name}
                        onClick={() => setSelectedSkill(skill.name)}
                        onMouseEnter={() => setSelectedSkill(skill.name)}
                        className={`df-skill-tile ${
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
            </div>

            {/* New Section Replacing Percentage Bars: Full-Stack Architecture & Workflow */}
            <div className="df-workflow-section">
              <h2 className="df-section-title">How I Build Applications</h2>
              <p className="df-section-tagline">
                END-TO-END FULL-STACK DEVELOPMENT ARCHITECTURE &amp; WORKFLOW
              </p>
              <div className="df-workflow-grid">
                {workflowPillars.map((pillar) => (
                  <div key={pillar.title} className="df-workflow-card">
                    <div className="df-workflow-icon">{pillar.icon}</div>
                    <h3>{pillar.title}</h3>
                    <span className="df-workflow-sub">{pillar.subtitle}</span>
                    <p>{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="df-section">
          <div className="df-container">
            <h2 className="df-section-title">Education</h2>
            <div className="df-edu-card">
              <div className="df-edu-icon">
                <GraduationCap size={34} />
              </div>
              <div className="df-edu-content">
                <h3>Samarth College of Computer Science, Belhe</h3>
                <h4>Bachelor of Computer Applications (BCA - Science)</h4>
                <p className="df-muted">
                  Savitribai Phule Pune University (SPPU) &bull; 2024 – 2027 &bull;{" "}
                  <strong>Sem 4 SGPA: 8.45</strong>
                </p>
                <p className="df-edu-desc">
                  Focused on Object-Oriented Programming in Java, Data Structures,
                  Relational Database Management Systems (MySQL), and Full-Stack Web
                  Technologies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Work Experience Section */}
        <section id="experience" className="df-section">
          <div className="df-container">
            <h2 className="df-section-title">Work Experience</h2>
            <div className="df-exp-grid">
              <div className="df-exp-card">
                <div className="df-exp-banner">
                  <span>TechnoSignia Software Training Institute</span>
                </div>
                <div className="df-exp-badge">
                  <Briefcase size={26} />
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
          </div>
        </section>

        {/* Featured Projects Section with Project Icons, Live Links & GitHub Links */}
        <section id="projects" className="df-section">
          <div className="df-container">
            <div className="df-projects-header">
              <div>
                <h2 className="df-section-title">Projects</h2>
                <p className="df-section-tagline">
                  FULL-STACK &amp; FRONTEND PROJECTS SHOWCASED ON LINKEDIN &amp; GITHUB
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

            <div className="df-cards-grid">
              {filteredProjects.map((proj) => (
                <div key={proj.title} className="df-card">
                  <div>
                    <div className="df-card-top">
                      <div className="df-project-icon-box">{proj.icon}</div>
                      <span className="df-status-badge">{proj.status}</span>
                    </div>
                    <h3>{proj.title}</h3>
                    <p>{proj.description}</p>
                  </div>

                  <div>
                    <div className="df-card-tags">
                      {proj.tech.map((t) => (
                        <span key={t} className="df-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="df-card-links">
                      <a href={proj.github} target="_blank" rel="noreferrer">
                        <Github size={16} /> GitHub Repo
                      </a>
                      <a href={proj.live} target="_blank" rel="noreferrer">
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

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
          </div>
        </section>

        {/* Certifications / Achievements Section */}
        <section id="achievements" className="df-section">
          <div className="df-container">
            <h2 className="df-section-title">Certifications 🏆</h2>
            <p className="df-section-tagline">
              CERTIFICATIONS AND SOFTWARE ENGINEERING SIMULATIONS COMPLETED
            </p>

            <div className="df-cards-grid">
              {certifications.map((cert) => (
                <div key={cert.title} className="df-card df-cert-card">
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
                    <a href={cert.link} target="_blank" rel="noreferrer">
                      <ExternalLink size={16} /> View on LinkedIn
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="df-section">
          <div className="df-container df-contact-box">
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
        </section>
      </main>

      <footer className="df-footer">
        <p>Made with ❤️ by Prathmesh Panmand</p>
      </footer>
    </div>
  );
}