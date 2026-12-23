import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, CheckCircle2,
  Code2, Database, Download, FileText, Github, Globe, GraduationCap,
  Layers, Lightbulb, Linkedin, Mail, MapPin, Menu, Monitor, Phone,
  Send, Terminal, Users, Wrench, X
} from "lucide-react";
import "./styles.css";

const email = "saranysaranyasakthi2@gmail.com";
const phone = "+91 80158 30337";
const phoneHref = "tel:+918015830337";
const github = "https://github.com/saransakthi-dev";
const linkedin = "https://www.linkedin.com/in/saranyasakthi-saranya-56a764292";

/* Clean crisp inline tech icon tiles matching Saranya's actual resume skills */
const techTiles = [
  { name: "React.js", color: "#61dafb", mark: "atom" },
  { name: "TypeScript", color: "#3178c6", label: "TS" },
  { name: "JavaScript", color: "#f7df1e", label: "JS", darkText: true },
  { name: "Python", color: "#3776ab", label: "Py", alt: "#ffd43b" },
  { name: "Node.js", color: "#68a063", label: "JS+" },
  { name: "Flask", color: "#e5e7eb", label: "Fl" },
  { name: "FastAPI", color: "#009688", label: "FA" },
  { name: "MySQL", color: "#44a1c9", label: "SQL" },
  { name: "PostgreSQL", color: "#5f8dc5", label: "PG" },
  { name: "Tailwind CSS", color: "#38bdf8", mark: "wave" },
  { name: "Prisma", color: "#d1d5db", mark: "tri" },
  { name: "Git & GitHub", color: "#f05032", mark: "git" },
];

const skillGroups = [
  {
    title: "Languages & Core",
    icon: Code2,
    items: ["Python", "C", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Frontend",
    icon: Monitor,
    items: ["HTML", "CSS", "React.js", "Vite", "Tailwind CSS", "Chart.js"],
  },
  {
    title: "Backend & APIs",
    icon: Terminal,
    items: ["Flask", "FastAPI", "Node.js", "Fastify", "Prisma", "REST APIs"],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["MySQL", "PostgreSQL", "SQLite"],
  },
  {
    title: "Data & ML",
    icon: Layers,
    items: ["Pandas", "NumPy", "Scikit-learn", "Random Forest", "BeautifulSoup", "Requests"],
  },
  {
    title: "Tools & Analytics",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "Microsoft Excel", "Tableau"],
  },
];

const projects = [
  {
    number: "01",
    type: "Full Stack · Academic",
    title: "Attendance & Internal Assessment Management System",
    bullets: [
      "Developed attendance and academic-management workflows for staff and students.",
      "Designed modules for attendance, subjects, timetable, and internal assessments.",
    ],
    stack: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Fastify", "Prisma", "PostgreSQL"],
    repoUrl: "https://github.com/saransakthi-dev/periyar-attendance-erp-file",
    linkLabel: "View on GitHub",
  },
  {
    number: "02",
    type: "Web App · Machine Learning",
    title: "AI-Based Price Comparison Web Scraper",
    bullets: [
      "Built an application to collect and compare product prices across e-commerce platforms.",
      "Added price prediction, price-history tracking, authentication, and wishlist features.",
    ],
    stack: ["React.js", "Flask", "Python", "SQLite", "BeautifulSoup", "Requests", "Scikit-learn", "Chart.js"],
    repoUrl: "https://github.com/saransakthi-dev/price-comparison-web-scraper",
    linkLabel: "View on GitHub",
  },
  {
    number: "03",
    type: "Healthcare · AI / ML",
    title: "HealthWise-AI – AI-Based Health Data Analysis and Risk Assessment System",
    bullets: [
      "Built a healthcare application to manage user health data and calculate BMI.",
      "Used a Random Forest model to estimate health risks from age, BMI, lifestyle, and health factors.",
    ],
    stack: ["Python", "Pandas", "NumPy", "MySQL", "Flask", "Scikit-learn", "Random Forest"],
  },
  {
    number: "04",
    type: "Desktop App · Python",
    title: "Website Blocker Using Python",
    bullets: [
      "Created a desktop GUI to block unwanted websites and manage blocked-site data in MySQL.",
    ],
    stack: ["Python", "Tkinter", "MySQL"],
  },
];

const experiences = [
  {
    role: "Full Stack Development Intern",
    company: "Tech Scube",
    date: "June 2026",
    badge: "Internship",
    points: [
      "Built responsive React.js interfaces and integrated them with a FastAPI backend.",
      "Worked with MySQL and REST APIs on a Staff Attendance Management System.",
    ],
  },
  {
    role: "UI/UX Design Intern",
    company: "Oduga Tech",
    date: "May 2024",
    badge: "Internship",
    points: [
      "Designed responsive UI layouts and interactive prototypes.",
      "Focused on usability and user-experience improvements.",
    ],
  },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Periyar University",
    date: "2025 – 2027 · Pursuing",
    badge: "Postgraduate",
    detail: "Deepening knowledge in software engineering, web technologies, databases, and machine learning.",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Salem Kongunaadu Arts and Science College for Women · Periyar University",
    date: "2022 – 2025",
    badge: "Undergraduate",
    detail: "Completed undergraduate degree with a strong foundation in programming and computer applications.",
  },
];

const certifications = [
  { title: "NPTEL – The Joy of Computing", detail: "Certification" },
  { title: "Diploma in Programming Language", detail: "Certification" },
  { title: "Full Stack Development Internship Certificate", detail: "Tech Scube" },
  { title: "NSS Volunteer", detail: "Community service and social-awareness activities" },
];

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function BrandMark() {
  return (
    <svg className="brand-mark-svg" viewBox="0 0 36 42" fill="none" aria-hidden="true">
      <path
        d="M27.5 11.5C25.1 8.6 21.4 7.2 17.2 7.8C12 8.5 8.5 11.6 8.5 15.6C8.5 19.7 12.1 21.5 17.7 22.8C23.3 24.1 26.2 25.6 26.2 29C26.2 32.3 22.7 34.7 17.9 34.7C13.7 34.7 10.4 33 8 30.2"
        stroke="url(#sVioletGrad)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="sVioletGrad" x1="6" y1="6" x2="28" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function TechIcon({ tile }) {
  if (tile.mark === "atom") {
    return (
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
        <circle cx="20" cy="20" r="3.2" fill={tile.color} />
        <ellipse cx="20" cy="20" rx="15" ry="6.2" stroke={tile.color} strokeWidth="1.9" />
        <ellipse cx="20" cy="20" rx="15" ry="6.2" stroke={tile.color} strokeWidth="1.9" transform="rotate(60 20 20)" />
        <ellipse cx="20" cy="20" rx="15" ry="6.2" stroke={tile.color} strokeWidth="1.9" transform="rotate(120 20 20)" />
      </svg>
    );
  }
  if (tile.mark === "wave") {
    return (
      <svg viewBox="0 0 40 40" width="36" height="36" fill={tile.color}>
        <path d="M20 11c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C22.08 18.26 23.78 20 27.5 20c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C25.42 12.74 23.72 11 20 11zm-7.5 9c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C14.58 27.26 16.28 29 20 29c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C17.92 21.74 16.22 20 12.5 20z" />
      </svg>
    );
  }
  if (tile.mark === "tri") {
    return (
      <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
        <path d="M20 5L33 29L16 35L7 29L20 5Z" stroke={tile.color} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M20 5L16 35" stroke={tile.color} strokeWidth="2" />
      </svg>
    );
  }
  if (tile.mark === "git") {
    return (
      <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
        <rect x="20" y="5" width="21" height="21" rx="3" transform="rotate(45 20 5)" fill={tile.color} />
        <circle cx="20" cy="14" r="2.2" fill="#131b1c" />
        <circle cx="20" cy="25" r="2.2" fill="#131b1c" />
        <circle cx="25.5" cy="19.5" r="2.2" fill="#131b1c" />
        <path d="M20 14v11M20 16l5.5 3.5" stroke="#131b1c" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: 9,
        display: "grid",
        placeItems: "center",
        fontFamily: "var(--font-mono)",
        fontWeight: 700,
        fontSize: 12.5,
        background: tile.alt
          ? `linear-gradient(135deg, ${tile.color} 50%, ${tile.alt} 50%)`
          : tile.color,
        color: tile.darkText ? "#111827" : tile.color === "#e5e7eb" ? "#111827" : "#ffffff",
      }}
    >
      {tile.label}
    </div>
  );
}

function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <div className="heading-row">
        <span className="heading-dash" />
        <h2>{title}</h2>
      </div>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setNotice("Please complete every field before sending.");
      return;
    }
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!valid) {
      setNotice("Please enter a valid email address.");
      return;
    }
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setNotice("Your email app should open with the message prepared. Send it there to complete delivery.");
  };

  return (
    <div className="app-shell">
      {/* Header */}
      <header className={scrolled ? "topbar-outer scrolled" : "topbar-outer"}>
        <div className="topbar">
          <a className="brand" href="#home" onClick={() => setActiveNav("Home")} aria-label="Saranya S home">
            <BrandMark />
            <span>Saranya S.</span>
          </a>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {nav.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className={activeNav === label ? "active" : ""}
                onClick={() => {
                  setActiveNav(label);
                  setMenuOpen(false);
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="header-controls">
            <a className="nav-resume-btn" href="/Saranya_Resume.pdf" download>
              Download Resume <Download size={15} />
            </a>
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <div className="hero-shell" id="home">
          <svg className="hero-wave-left" viewBox="0 0 300 620" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0C140 80 18 220 120 350C210 465 40 540 0 620H0V0Z" fill="#2e1a47" fillOpacity="0.48" />
            <path d="M0 140C95 210 20 360 85 480C125 555 40 595 0 620V140Z" fill="#3b2163" fillOpacity="0.32" />
          </svg>
          <svg className="hero-wave-right" viewBox="0 0 480 620" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M480 0C360 120 310 240 480 390V0Z" fill="#7c3aed" fillOpacity="0.46" />
            <path d="M120 620C220 460 350 430 480 350V620H120Z" fill="#2e1a47" fillOpacity="0.56" />
          </svg>

          <section className="hero section-wrap">
            <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
              <div className="hero-pill">
                <Code2 size={15} /> Full Stack Developer
              </div>
              <p className="hero-hi">Hi, I’m</p>
              <h1>Saranya S.</h1>
              <div className="hero-role">
                MCA Student <span>|</span> Aspiring Software Developer
              </div>
              <p className="hero-description">
                I build full-stack web applications that are scalable, user-friendly, and solve real-world problems using React, Python, Node.js, and modern databases.
              </p>
              <div className="hero-actions">
                <a className="button button-accent" href="#contact">
                  <Send size={15} /> Get in Touch
                </a>
                <a className="button button-outline" href="#projects">
                  <Github size={16} /> View Projects
                </a>
              </div>
              <div className="social-row">
                <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
                <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
                <a href={`mailto:${email}`} aria-label="Email"><Mail size={18} /></a>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="portrait-ring-wrap">
                <div className="violet-orb" aria-hidden="true" />
                <div className="portrait-circle">
                  <img src="/profile.jpg" alt="Portrait of Saranya S" />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="hero-stats"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="stat-card">
                <span className="stat-icon"><Code2 size={21} /></span>
                <div>
                  <strong>4+</strong>
                  <span>Projects</span>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon"><Layers size={21} /></span>
                <div>
                  <strong>2</strong>
                  <span>Internships</span>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon"><GraduationCap size={22} /></span>
                <div>
                  <strong>MCA</strong>
                  <span>(2025 – 2027)</span>
                </div>
              </div>
            </motion.div>
          </section>
        </div>

        {/* About Me Band */}
        <section className="band-about" id="about">
          <div className="section-wrap">
            <div className="about-layout">
              <motion.div
                className="about-bio"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="about-heading">
                  <div className="heading-row">
                    <span className="heading-dash" />
                    <h2>About Me</h2>
                  </div>
                </div>
                <p>
                  I’m Saranya S., an MCA student at Periyar University, Salem, with hands-on internship and project experience building responsive web interfaces and database-driven applications with React.js, Python, Flask, FastAPI, Node.js, MySQL, and PostgreSQL.
                </p>
                <a className="button button-outline-accent" href="#experience">
                  Know More <ArrowRight size={15} />
                </a>
              </motion.div>

              <div className="about-pillars">
                <div className="pillar-item">
                  <span className="pillar-icon"><Monitor size={28} strokeWidth={1.6} /></span>
                  <div>
                    <strong>Full Stack Development</strong>
                    <small>(React / Python / Node.js / SQL)</small>
                  </div>
                </div>
                <div className="pillar-item">
                  <span className="pillar-icon"><Lightbulb size={28} strokeWidth={1.6} /></span>
                  <div>
                    <strong>Problem Solving</strong>
                    <small>&amp; Data-Driven Thinking</small>
                  </div>
                </div>
                <div className="pillar-item">
                  <span className="pillar-icon"><Users size={28} strokeWidth={1.6} /></span>
                  <div>
                    <strong>Team Collaboration</strong>
                    <small>&amp; Clear Communication</small>
                  </div>
                </div>
              </div>

              <motion.div
                className="about-desk-card about-nature-card"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                aria-label="Creative twilight botanical illustration"
              >
                <svg className="nature-art" viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
                  <defs>
                    <linearGradient id="skyGrad" x1="0" y1="0" x2="640" y2="400" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#121428" />
                      <stop offset="48%" stopColor="#261b4d" />
                      <stop offset="100%" stopColor="#4c2b82" />
                    </linearGradient>
                    <radialGradient id="moonHalo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(468 112) rotate(90) scale(130)">
                      <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.48" />
                      <stop offset="40%" stopColor="#a78bfa" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#4c2b82" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="horizonGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(320 278) scale(300 110)">
                      <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.34" />
                      <stop offset="65%" stopColor="#7c3aed" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#161a29" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="hillFar" x1="320" y1="210" x2="320" y2="400" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#5b3fa0" stopOpacity="0.72" />
                      <stop offset="100%" stopColor="#1d1838" />
                    </linearGradient>
                    <linearGradient id="hillMid" x1="320" y1="245" x2="320" y2="400" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3b2670" />
                      <stop offset="100%" stopColor="#141326" />
                    </linearGradient>
                    <linearGradient id="hillNear" x1="320" y1="295" x2="320" y2="400" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#231942" />
                      <stop offset="100%" stopColor="#0d0e1a" />
                    </linearGradient>
                    <linearGradient id="moonGrad" x1="446" y1="86" x2="492" y2="140" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#f5f3ff" />
                      <stop offset="100%" stopColor="#c4b5fd" />
                    </linearGradient>
                  </defs>

                  {/* Sky & Atmosphere */}
                  <rect width="640" height="400" fill="url(#skyGrad)" />
                  <circle cx="468" cy="112" r="130" fill="url(#moonHalo)" />
                  <ellipse cx="320" cy="278" rx="300" ry="110" fill="url(#horizonGlow)" />

                  {/* Delicate Constellation Stars */}
                  <g fill="#ede9fe">
                    <circle cx="96" cy="72" r="1.8" opacity="0.85" />
                    <circle cx="152" cy="54" r="1.2" opacity="0.6" />
                    <circle cx="218" cy="96" r="1.6" opacity="0.75" />
                    <circle cx="288" cy="64" r="1.3" opacity="0.65" />
                    <circle cx="352" cy="108" r="1.7" opacity="0.8" />
                    <circle cx="118" cy="146" r="1.2" opacity="0.5" />
                    <circle cx="256" cy="158" r="1.4" opacity="0.55" />
                    <circle cx="548" cy="68" r="1.6" opacity="0.75" />
                    <circle cx="582" cy="128" r="1.2" opacity="0.6" />
                    <circle cx="404" cy="176" r="1.1" opacity="0.48" />
                  </g>
                  <path d="M96 72L152 54L218 96L288 64" stroke="#c4b5fd" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 4" />
                  <path d="M48 48L51 56L59 59L51 62L48 70L45 62L37 59L45 56L48 48Z" fill="#ddd6fe" opacity="0.65" />
                  <path d="M376 62L378 68L384 70L378 72L376 78L374 72L368 70L374 68L376 62Z" fill="#c4b5fd" opacity="0.75" />

                  {/* Luminous Crescent Moon */}
                  <path d="M486 112C486 131.88 469.88 148 450 148C446.6 148 443.3 147.52 440.2 146.64C446.5 142.2 451 134.8 451 126.4C451 112.9 439.9 102 426.4 102C426.2 102 426 102 425.8 102C430.7 86.9 444.9 76 461.6 76C475.1 76 486 92.1 486 112Z" fill="url(#moonGrad)" opacity="0.96" />

                  {/* Layered Misty Mountains */}
                  <path d="M0 272C94 218 168 232 256 264C344 296 428 202 522 216C574 224 612 246 640 258V400H0V272Z" fill="url(#hillFar)" />
                  <path d="M0 302C110 256 208 292 316 268C424 244 520 276 640 248V400H0V302Z" fill="url(#hillMid)" />
                  <path d="M0 332C120 302 228 338 354 312C462 290 546 318 640 304V400H0V332Z" fill="url(#hillNear)" />

                  {/* Subtle Flowing Botanical Lavender & Leaf Silhouettes (Foreground) */}
                  <g className="botanical-sway">
                    <path d="M518 400C516 336 534 274 562 218" stroke="#c4b5fd" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
                    <ellipse cx="556" cy="228" rx="6" ry="11" transform="rotate(-24 556 228)" fill="#ddd6fe" opacity="0.88" />
                    <ellipse cx="546" cy="248" rx="6.5" ry="11" transform="rotate(26 546 248)" fill="#c4b5fd" opacity="0.84" />
                    <ellipse cx="539" cy="268" rx="6" ry="10.5" transform="rotate(-22 539 268)" fill="#a78bfa" opacity="0.8" />
                    <ellipse cx="534" cy="288" rx="6" ry="10" transform="rotate(24 534 288)" fill="#a78bfa" opacity="0.75" />
                    <ellipse cx="527" cy="310" rx="5.5" ry="9.5" transform="rotate(-18 527 310)" fill="#8b5cf6" opacity="0.7" />
                    <path d="M582 400C584 348 594 304 612 260" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                    <ellipse cx="606" cy="272" rx="5" ry="9" transform="rotate(-18 606 272)" fill="#c4b5fd" opacity="0.75" />
                    <ellipse cx="598" cy="292" rx="5.5" ry="9.5" transform="rotate(20 598 292)" fill="#a78bfa" opacity="0.7" />
                    <ellipse cx="592" cy="314" rx="5" ry="9" transform="rotate(-16 592 314)" fill="#8b5cf6" opacity="0.65" />
                    <path d="M472 400C468 358 456 322 436 286" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round" opacity="0.52" />
                    <path d="M450 318C434 316 426 306 424 294C436 298 446 306 450 318Z" fill="#c4b5fd" opacity="0.55" />
                    <path d="M460 340C476 334 484 324 488 312C474 318 464 328 460 340Z" fill="#a78bfa" opacity="0.5" />
                  </g>

                  {/* Tiny Floating Ambient Fireflies */}
                  <circle cx="198" cy="252" r="3" fill="#ddd6fe" opacity="0.75" />
                  <circle cx="312" cy="236" r="2.2" fill="#c4b5fd" opacity="0.68" />
                  <circle cx="436" cy="264" r="2.6" fill="#ddd6fe" opacity="0.7" />
                  <circle cx="144" cy="298" r="2" fill="#a78bfa" opacity="0.6" />
                </svg>

                <div className="nature-overlay">
                  <span className="nature-chip">✦ Curious Mind</span>
                  <p>Build with logic.<br />Create with <em>calm &amp; clarity.</em></p>
                  <small>Salem · Tamil Nadu, India</small>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="section-wrap" id="skills">
          <SectionHeading
            title="Tech Stack"
            subtitle="Technologies, frameworks, and tools from my internships, coursework, and full-stack projects."
          />
          <div className="tech-tiles">
            {techTiles.map((tile) => (
              <div className="tech-tile" key={tile.name}>
                <div className="tech-tile-icon"><TechIcon tile={tile} /></div>
                <span>{tile.name}</span>
              </div>
            ))}
          </div>

          <div className="skill-groups-wrap">
            {skillGroups.map((group) => (
              <div className="skill-group-card" key={group.title}>
                <h3><group.icon size={17} /> {group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="section-wrap" id="projects">
          <SectionHeading
            title={<>Featured <span>Projects</span></>}
            subtitle="End-to-end academic, internship, and machine learning applications I have built."
          />
          <div className="projects-grid">
            {projects.map((project) => (
              <motion.article
                className="project-card"
                key={project.number}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
              >
                <div>
                  <div className="project-top">
                    <span className="project-number">Project {project.number}</span>
                    <span className="project-type">{project.type}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <ul className="project-bullets">
                    {project.bullets.map((b) => (
                      <li key={b}><CheckCircle2 size={16} /> <span>{b}</span></li>
                    ))}
                  </ul>
                </div>

                <div className="project-footer">
                  <div className="project-stack">
                    {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  <a className="project-link" href={project.repoUrl || github} target="_blank" rel="noreferrer">
                    {project.linkLabel || "View GitHub profile"} <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Experience & Education Band */}
        <div className="band-alt" id="experience">
          <section className="section-wrap">
            <div className="dual-grid">
              <div>
                <SectionHeading
                  title={<>Internship <span>Experience</span></>}
                  subtitle="Hands-on industry exposure building real-world web and UI/UX solutions."
                />
                <div className="timeline-list">
                  {experiences.map((exp) => (
                    <div className="timeline-card" key={exp.role}>
                      <span className="timeline-dot" aria-hidden="true" />
                      <div className="timeline-meta">
                        <span className="timeline-badge">{exp.badge}</span>
                        <span className="timeline-date">{exp.date}</span>
                      </div>
                      <h3>{exp.role}</h3>
                      <h4>{exp.company}</h4>
                      <ul>
                        {exp.points.map((pt) => <li key={pt}>{pt}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div id="education">
                <SectionHeading
                  title={<span>Education</span>}
                  subtitle="Academic journey focused on computer applications and software engineering."
                />
                <div className="timeline-list">
                  {education.map((edu) => (
                    <div className="timeline-card" key={edu.degree}>
                      <span className="timeline-dot" aria-hidden="true" />
                      <div className="timeline-meta">
                        <span className="timeline-badge">{edu.badge}</span>
                        <span className="timeline-date">{edu.date}</span>
                      </div>
                      <h3>{edu.degree}</h3>
                      <h4>{edu.institution}</h4>
                      <p>{edu.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Certifications & Languages */}
        <section className="section-wrap">
          <div className="credentials-panel">
            <div>
              <div className="heading-row">
                <span className="heading-dash" />
                <h2>Certifications &amp; <span>Achievements</span></h2>
              </div>
              <p>Continuous learning, certified skills, and community involvement beyond the classroom.</p>
              <div className="lang-row">
                <span className="lang-label"><Globe size={15} /> Languages:</span>
                <span className="lang-chip">English</span>
                <span className="lang-chip">Tamil</span>
              </div>
            </div>
            <div className="credential-list">
              {certifications.map((item) => (
                <div className="credential-item" key={item.title}>
                  <Award size={20} />
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.detail}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Resume CTA Banner */}
        <section className="section-wrap" style={{ paddingTop: 48 }}>
          <div className="resume-banner">
            <div className="resume-symbol"><FileText size={26} /></div>
            <div>
              <h2>Ready to review my <span>updated résumé?</span></h2>
              <p>Download the latest copy covering my MCA progress, internships, technical skills, and all 4 projects.</p>
            </div>
            <a className="button button-accent" href="/Saranya_Resume.pdf" target="_blank" rel="noreferrer">
              <Download size={16} /> View / Download Resume
            </a>
          </div>
        </section>

        {/* Contact */}
        <section className="section-wrap" id="contact">
          <SectionHeading
            title={<>Get in <span>Touch</span></>}
            subtitle="I’m open to full-stack internships, software developer roles, and meaningful collaborations."
          />
          <div className="contact-grid">
            <div className="contact-info">
              <a className="contact-item" href={phoneHref}>
                <span><Phone size={18} /></span>
                <div>
                  <small>Phone</small>
                  <strong>{phone}</strong>
                </div>
                <ArrowUpRight size={17} />
              </a>
              <a className="contact-item" href={`mailto:${email}`}>
                <span><Mail size={18} /></span>
                <div>
                  <small>Email</small>
                  <strong>{email}</strong>
                </div>
                <ArrowUpRight size={17} />
              </a>
              <a className="contact-item" href={linkedin} target="_blank" rel="noreferrer">
                <span><Linkedin size={18} /></span>
                <div>
                  <small>LinkedIn</small>
                  <strong>Connect professionally</strong>
                </div>
                <ArrowUpRight size={17} />
              </a>
              <a className="contact-item" href={github} target="_blank" rel="noreferrer">
                <span><Github size={18} /></span>
                <div>
                  <small>GitHub</small>
                  <strong>github.com/saransakthi-dev</strong>
                </div>
                <ArrowUpRight size={17} />
              </a>
              <div className="contact-location">
                <MapPin size={16} /> Salem, Tamil Nadu, India
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  Your name
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    required
                  />
                </label>
                <label>
                  Email address
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>
              <label>
                Subject
                <input
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="What would you like to discuss?"
                  required
                />
              </label>
              <label>
                Message
                <textarea
                  rows="5"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message..."
                  required
                />
              </label>
              <button className="button button-accent submit-button" type="submit">
                Send via Email App <Send size={15} />
              </button>
              {notice && <p className="form-notice" role="status">{notice}</p>}
              <p className="form-hint">
                Your default email app will open with the details pre-filled. Review and send it there; this portfolio does not store form data.
              </p>
            </form>
          </div>
        </section>
      </main>

      <div className="footer-outer">
        <footer className="footer">
          <a className="brand" href="#home">
            <BrandMark />
            <span>Saranya S.</span>
          </a>
          <p>Designed &amp; built with care by Saranya S.</p>
          <div className="footer-right">
            <span>© {new Date().getFullYear()} Saranya S</span>
            <a href="#home">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
