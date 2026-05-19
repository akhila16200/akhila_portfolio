import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";

const skills = {
  "Backend": ["Java", "Spring Boot", "FastAPI", "Node.js", "RESTful APIs", "Microservices", "Distributed Systems"],
  "Frontend": ["React.js", "Angular", "TypeScript", "HTML5", "CSS3"],
  "Cloud & DevOps": ["AWS (EC2, S3, ECS, Lambda, RDS, IAM)", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Jenkins"],
  "Databases": ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Aurora PostgreSQL"],
  "Messaging": ["Apache Kafka", "Event-Driven Architecture", "Spark Structured Streaming"],
  "AI / ML": ["TensorFlow", "PyTorch", "Scikit-learn", "Hugging Face Transformers", "OpenAI API", "MLflow", "spaCy", "Pandas", "NumPy"],
  "Security": ["OAuth2", "JWT", "RBAC", "API Security"],
  "Testing": ["JUnit", "Mockito", "Jest", "Cypress", "TDD"],
};

const experiences = [
  {
    company: "PNC Bank",
    role: "Software Engineer",
    period: "Jul 2025 – Present",
    location: "USA",
    tag: "Banking",
    color: "#0ea5e9",
    highlights: [
      { metric: "35%", label: "Latency Reduction", detail: "via Kafka + Lambda real-time payment streaming" },
      { metric: "25%", label: "Throughput Boost", detail: "via Redis caching + Aurora PostgreSQL tuning" },
    ],
    bullets: [
      "Spearheaded development for the Digital Payments Modernization Platform, architecting cloud-native microservices using Java, Spring Boot, and AWS ECS to support secure, high-volume financial transactions.",
      "Engineered scalable data processing pipelines leveraging Apache Kafka and AWS Lambda to enable near real-time payment event streaming, reducing transaction latency by 35%.",
      "Designed and implemented RESTful APIs with OpenAPI specifications, enforcing OAuth2 and enterprise-grade API security standards aligned with banking compliance requirements.",
      "Integrated distributed caching using Redis and optimized SQL queries in Aurora PostgreSQL, improving system throughput by 25% during peak transaction windows.",
      "Orchestrated infrastructure provisioning through Terraform and automated CI/CD workflows in GitHub Actions, ensuring consistent deployments across multi-environment AWS accounts.",
      "Collaborated with cross-functional risk, compliance, and DevSecOps teams in Agile ceremonies, conducting code reviews and implementing observability using Prometheus and Grafana.",
    ],
    tech: ["Java", "Spring Boot", "AWS ECS", "Apache Kafka", "AWS Lambda", "Redis", "Aurora PostgreSQL", "Terraform", "OAuth2", "Prometheus", "Grafana", "GitHub Actions"],
  },
  {
    company: "Trigent",
    role: "Software Engineer",
    period: "Sep 2020 – Jul 2023",
    location: "India",
    tag: "Retail",
    color: "#8b5cf6",
    highlights: [
      { metric: "30%", label: "API Response Time", detail: "PostgreSQL indexing & query optimisation" },
      { metric: "40%", label: "Faster Deployments", detail: "Jenkins + GitHub Actions CI/CD automation" },
      { metric: "85%", label: "Code Coverage", detail: "JUnit & Mockito test suites" },
    ],
    bullets: [
      "Contributed to the Smart Retail Order Management System, developing RESTful microservices using Python and FastAPI to streamline order processing and inventory synchronization across distributed environments.",
      "Designed and optimized relational database schemas in PostgreSQL, implementing indexing and query tuning strategies that improved API response time by 30%.",
      "Built responsive user interfaces using React.js and integrated them with backend services through secure JWT-based authentication mechanisms.",
      "Implemented event-driven communication using Apache Kafka to enable asynchronous order updates and real-time notification workflows.",
      "Automated CI/CD pipelines with Jenkins and GitHub Actions, ensuring consistent build validation and reducing deployment cycle time by 40%.",
      "Containerized applications using Docker and orchestrated deployments in Kubernetes clusters to enhance scalability and environment consistency.",
      "Strengthened application security by enforcing RBAC policies and integrating OAuth2 protocols for secure API access control.",
      "Developed unit and integration test suites using JUnit and Mockito, increasing code coverage to 85% and improving release stability.",
      "Collaborated in Agile Scrum teams, participating in sprint planning, backlog refinement, and peer code reviews while documenting system architecture and APIs using Swagger and Confluence.",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "React.js", "Apache Kafka", "Docker", "Kubernetes", "JWT", "RBAC", "OAuth2", "Jenkins", "GitHub Actions", "JUnit", "Mockito"],
  },
];

const projects = [
  {
    title: "Intelligent Document Processing System",
    icon: "📄",
    color: "#0ea5e9",
    summary: "NLP-based document extraction engine for invoices & contracts",
    tech: ["Hugging Face Transformers", "spaCy", "Tesseract OCR", "MLflow", "Kubernetes", "Python", "MLOps"],
    points: [
      "Designed an NLP-based document extraction engine using Hugging Face Transformers and spaCy to parse invoices and contracts at scale.",
      "Implemented OCR integration with Tesseract and built automated data validation rules for structured output generation from unstructured documents.",
      "Orchestrated end-to-end MLOps workflows using MLflow and Kubernetes to manage model versioning, deployment, and performance tracking.",
    ],
    tags: ["NLP", "MLOps", "OCR", "AI/ML"],
  },
  {
    title: "Real-Time Fraud Detection System",
    icon: "🛡️",
    color: "#8b5cf6",
    summary: "ML pipeline identifying suspicious transaction patterns in real time",
    tech: ["Python", "Scikit-learn", "Apache Kafka", "Spark Structured Streaming", "AWS Lambda", "AWS API Gateway", "AWS SNS"],
    points: [
      "Developed a machine learning–based fraud detection pipeline using Python, Scikit-learn, and feature engineering techniques to identify suspicious transaction patterns.",
      "Implemented real-time data ingestion with Apache Kafka and processed streaming data using Spark Structured Streaming for sub-second anomaly detection.",
      "Deployed the solution on AWS using Lambda and API Gateway, integrating alert notifications with SNS for risk monitoring teams.",
    ],
    tags: ["ML", "Real-time", "AWS", "Kafka"],
  },
  {
    title: "Coronary Artery Disease Detection Using Deep Learning",
    icon: "🩺",
    color: "#8b5cf6",
    summary: "Deep learning system for detecting CAD from angiography data",
    tech: ["Python", "UNet++", "YOLOv7", "Deep Learning", "Image Processing", "Computer Vision"],
    points: [
      "Collaborated on CADICA project to detect Coronary Artery Disease using deep learning models including UNet++ optimized with Aquila, achieving 99.5% accuracy.",
      "Streamlined workflows for data collection and preprocessing, reducing project timeline by 20%.",
      "Applied advanced image processing and feature extraction using YOLOv7, reducing computational cost while maintaining high accuracy.",
      "Processed 668 invasive coronary angiography videos from 42 patients to improve model robustness across diverse cases.",
      "Achieved precision of 98.95% and F1-score of 98.95%, demonstrating strong clinical applicability.",
    ],
    tags: ["Deep Learning", "Healthcare", "Computer Vision", "AI/ML"],
  },
  {
    title: "Comparative Analysis of Facial Emotion Recognition Models",
    icon: "😊",
    color: "#0ea5e9",
    summary: "Performance comparison of deep learning models for emotion detection",
    tech: ["Python", "MobileNetV2", "CBAM", "Computer Vision", "Deep Learning"],
    points: [
      "Implemented and evaluated MobileNetV2 and MobileNetV2 with CBAM for facial emotion recognition.",
      "Improved model accuracy from 56.41% to 60.70% using attention mechanisms (CBAM).",
      "Collaborated with team members to optimize data collection and preprocessing workflows, reducing project timeline by 20%.",
      "Worked extensively with datasets and image analysis techniques to enhance model performance.",
    ],
    tags: ["Computer Vision", "Deep Learning", "FER", "AI/ML"],
  },
];

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,700&family=Playfair+Display:wght@400;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #030712; color: #e2e8f0; font-family: 'DM Sans', sans-serif; -webkit-font-smoothing: antialiased; }
  ::selection { background: #0ea5e920; color: #7dd3fc; }
  a { color: inherit; text-decoration: none; }
  .glow-dot { animation: pulse 2.5s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;box-shadow:0 0 0 0 #22c55e60;}50%{opacity:.8;box-shadow:0 0 0 6px #22c55e00;} }
  .fade-in { animation: fadeIn 0.5s ease both; }
  @keyframes fadeIn { from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:none;} }
  .page-in { animation: pageIn 0.4s ease both; }
  @keyframes pageIn { from{opacity:0;transform:translateX(20px);}to{opacity:1;transform:none;} }
  .card-hover { transition: transform 0.25s, border-color 0.25s; }
  .card-hover:hover { transform: translateY(-4px); border-color: #0ea5e940 !important; }
  .skill-chip { transition: all 0.2s; cursor: default; }
  .skill-chip:hover { background: #0ea5e920 !important; color: #7dd3fc !important; border-color: #0ea5e940 !important; }
  .metric-card { transition: transform 0.2s; }
  .metric-card:hover { transform: scale(1.03); }
  .nav-btn { transition: all 0.2s; cursor: pointer; }
  .nav-btn:hover { background: #1e293b !important; color: #cbd5e1 !important; }
  .ghost-btn { transition: all 0.2s; cursor: pointer; }
  .ghost-btn:hover { background: #0f172a !important; border-color: #334155 !important; color: #e2e8f0 !important; }
  .copy-row { cursor: pointer; transition: border-color 0.2s; }
  .copy-row:hover { border-color: #0ea5e940 !important; }
  .proj-header { cursor: pointer; transition: background 0.15s; }
  .proj-header:hover { background: #0a0f1a !important; }
  .quick-card { cursor: pointer; transition: transform 0.2s, border-color 0.2s; }
  .quick-card:hover { transform: translateY(-3px); border-color: #0ea5e940 !important; }
`;

function Tag({ label, color = "#334155" }) {
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, letterSpacing: "0.06em",
      padding: "3px 10px", borderRadius: 20,
      background: color + "18", color, border: `1px solid ${color}40`,
      display: "inline-block", lineHeight: 1.6,
    }}>{label}</span>
  );
}

function Pill({ label }) {
  return (
    <span style={{
      fontSize: 11, padding: "5px 11px", borderRadius: 7,
      background: "#0f172a", color: "#94a3b8", border: "1px solid #1e293b",
      display: "inline-block", lineHeight: 1.5,
    }}>{label}</span>
  );
}

function PageShell({ children }) {
  return (
    <div className="page-in" style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 28px 80px" }}>
      {children}
    </div>
  );
}

function PageHead({ eyebrow, title, subtitle, accent = "#0ea5e9" }) {
  return (
    <div style={{ marginBottom: 56 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div style={{ width: 36, height: 2, background: accent }} />
        <span style={{ fontSize: 11, letterSpacing: "0.16em", fontWeight: 700, color: accent, textTransform: "uppercase" }}>{eyebrow}</span>
      </div>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px,5vw,52px)", fontWeight: 700, color: "#f8fafc", lineHeight: 1.1, marginBottom: subtitle ? 14 : 0 }}>{title}</h1>
      {subtitle && <p style={{ fontSize: 16, color: "#64748b", maxWidth: 560, lineHeight: 1.75 }}>{subtitle}</p>}
    </div>
  );
}

/* NAV */
function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Home", to: "/" },
    { label: "Skills", to: "/skills" },
    { label: "Experience", to: "/experience" },
    { label: "Projects", to: "/projects" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 64,
      display: "flex", alignItems: "center",
      padding: "0 max(20px, calc((100% - 1100px)/2 + 28px))",
      justifyContent: "space-between",
      background: scrolled ? "rgba(3,7,18,0.95)" : "rgba(3,7,18,0.65)",
      backdropFilter: "blur(14px)",
      borderBottom: `1px solid ${scrolled ? "#1e293b" : "transparent"}`,
      transition: "all 0.3s",
    }}>
      <div onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
        <div style={{
          width: 32, height: 32, borderRadius: 9,
          background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 12, fontWeight: 800, color: "#fff",
        }}>AB</div>
        <span style={{ fontWeight: 700, fontSize: 15, color: "#f1f5f9", letterSpacing: "-0.01em" }}>Akhila.dev</span>
      </div>
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
        {links.map(({ label, to }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <button key={to} className="nav-btn" onClick={() => navigate(to)} style={{
              padding: "6px 14px", borderRadius: 8, fontFamily: "inherit",
              border: active ? "1px solid #0ea5e930" : "1px solid transparent",
              background: active ? "#0ea5e915" : "transparent",
              color: active ? "#7dd3fc" : "#94a3b8",
              fontWeight: 500, fontSize: 13,
            }}>{label}</button>
          );
        })}
      </div>
    </nav>
  );
}

/* HOME PAGE */
function HomePage() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px 28px 60px", maxWidth: 1100, margin: "0 auto" }}>
      <div className="fade-in">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <div className="glow-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} />
          <span style={{ fontSize: 13, color: "#22c55e", fontWeight: 500 }}>Open to full-time opportunities</span>
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontWeight: 700,
          fontSize: "clamp(44px, 8vw, 88px)", lineHeight: 1.06, letterSpacing: "-0.02em",
          color: "#f8fafc", marginBottom: 22,
        }}>
          Akhilandeswari<br />
          <span style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundImage: "linear-gradient(90deg,#0ea5e9 20%,#8b5cf6 80%)" }}>Battineni</span>
        </h1>
        <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 580, lineHeight: 1.75, marginBottom: 10 }}>
          Software Engineer specialising in <span style={{ color: "#cbd5e1", fontWeight: 500 }}>cloud-native microservices</span>, event-driven systems, and AI/ML integration — 3+ years across banking and retail.
        </p>
        <p style={{ fontSize: 14, color: "#475569", marginBottom: 40 }}>MSc Software Engineering · San Jose State University &nbsp;·&nbsp; Currently @ PNC Bank, USA</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 72 }}>
          <button onClick={() => navigate("/projects")} style={{
            padding: "13px 30px", borderRadius: 9, border: "none", cursor: "pointer",
            background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)", color: "#fff",
            fontWeight: 600, fontSize: 14, fontFamily: "inherit",
          }}>View Projects →</button>
          {[["Experience", "/experience"], ["Skills", "/skills"], ["Contact", "/contact"]].map(([l, p]) => (
            <button key={l} className="ghost-btn" onClick={() => navigate(p)} style={{
              padding: "13px 24px", borderRadius: 9, border: "1px solid #1e293b", cursor: "pointer",
              background: "transparent", color: "#94a3b8", fontWeight: 500, fontSize: 14, fontFamily: "inherit",
            }}>{l}</button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="fade-in" style={{ animationDelay: "0.15s", borderTop: "1px solid #1e293b", paddingTop: 40, marginBottom: 56 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 28 }}>
          {[
            ["3+", "Years Experience"],
            ["2", "Industry Domains"],
            ["35%", "Latency Reduced"],
            ["40%", "Faster Deploys"],
            ["85%", "Code Coverage"],
          ].map(([v, l]) => (
            <div key={l}>
              <div style={{ fontSize: 30, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Playfair Display',serif", lineHeight: 1 }}>{v}</div>
              <div style={{ fontSize: 11, color: "#475569", marginTop: 6, lineHeight: 1.4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick nav */}
      <div className="fade-in" style={{ animationDelay: "0.25s", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14 }}>
        {[
          { icon: "⚙️", label: "Skills", desc: "8 categories · 40+ tools", to: "/skills", color: "#0ea5e9" },
          { icon: "🏢", label: "Experience", desc: "PNC Bank · Trigent", to: "/experience", color: "#8b5cf6" },
          { icon: "🚀", label: "Projects", desc: "AI/ML · Cloud systems", to: "/projects", color: "#0ea5e9" },
          { icon: "✉️", label: "Contact", desc: "Open to opportunities", to: "/contact", color: "#8b5cf6" },
        ].map(({ icon, label, desc, to, color }) => (
          <div key={to} className="quick-card" onClick={() => navigate(to)} style={{
            background: "#0d1117", border: "1px solid #1e293b", borderRadius: 12, padding: "20px 22px",
          }}>
            <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0", marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 12, color: "#475569", marginBottom: 12 }}>{desc}</div>
            <div style={{ fontSize: 12, color, fontWeight: 600 }}>Explore →</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* SKILLS PAGE */
function SkillsPage() {
  const icons = {
    "Backend": "🔧",
    "Frontend": "🖥️",
    "Cloud & DevOps": "☁️",
    "Databases": "🗄️",
    "Messaging": "📨",
    "AI / ML": "🤖",
    "Security": "🔒",
    "Testing": "✅",
  };
  return (
    <PageShell>
      <PageHead
        eyebrow="Expertise"
        title="Skills & Technologies"
        accent="#0ea5e9"
        subtitle="A comprehensive toolkit built across 3+ years of production engineering in banking and retail domains."
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: 16 }}>
        {Object.entries(skills).map(([cat, items], idx) => (
          <div key={cat} className="card-hover fade-in" style={{ animationDelay: `${idx * 0.05}s`, background: "#0d1117", border: "1px solid #1e293b", borderRadius: 14, padding: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 20 }}>{icons[cat]}</span>
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#475569", textTransform: "uppercase" }}>{cat}</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {items.map(s => (
                <span key={s} className="skill-chip" style={{
                  fontSize: 12, padding: "6px 12px", borderRadius: 7,
                  background: "#0f172a", color: "#94a3b8", border: "1px solid #1e293b",
                }}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education callout */}
      <div style={{ marginTop: 48, background: "linear-gradient(135deg,#0ea5e910,#8b5cf610)", border: "1px solid #0ea5e930", borderRadius: 14, padding: "28px 32px", display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
        <span style={{ fontSize: 34 }}>🎓</span>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", marginBottom: 4 }}>Master of Science in Software Engineering</div>
          <div style={{ fontSize: 14, color: "#64748b" }}>San Jose State University · San Jose, CA &nbsp;·&nbsp; Aug 2023 – May 2025</div>
        </div>
      </div>

      {/* Programming languages highlight */}
      <div style={{ marginTop: 24, background: "#0d1117", border: "1px solid #1e293b", borderRadius: 14, padding: "24px 28px" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#334155", textTransform: "uppercase", marginBottom: 14 }}>Programming Languages</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {["Java", "Python", "TypeScript", "SQL"].map(lang => (
            <span key={lang} style={{
              fontSize: 13, fontWeight: 600, padding: "8px 18px", borderRadius: 9,
              background: "linear-gradient(135deg,#0ea5e915,#8b5cf615)",
              color: "#cbd5e1", border: "1px solid #0ea5e930",
            }}>{lang}</span>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

/* EXPERIENCE PAGE */
function ExperiencePage() {
  const [active, setActive] = useState(0);
  const e = experiences[active];
  return (
    <PageShell>
      <PageHead
        eyebrow="Career"
        title="Work Experience"
        accent="#8b5cf6"
        subtitle="Production-grade engineering across high-volume financial and retail systems."
      />

      {/* Tabs */}
      <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap" }}>
        {experiences.map((ex, i) => (
          <button key={i} onClick={() => setActive(i)} style={{
            padding: "14px 26px", borderRadius: 10, cursor: "pointer", fontFamily: "inherit",
            border: `1px solid ${active === i ? ex.color + "60" : "#1e293b"}`,
            background: active === i ? ex.color + "12" : "#0d1117",
            color: active === i ? ex.color : "#64748b",
            fontWeight: 600, fontSize: 14, textAlign: "left",
            display: "flex", flexDirection: "column", gap: 3, transition: "all 0.2s",
          }}>
            <span>{ex.company}</span>
            <span style={{ fontSize: 11, fontWeight: 400, opacity: 0.7 }}>{ex.period}</span>
          </button>
        ))}
      </div>

      {/* Detail panel */}
      <div className="fade-in" key={active} style={{ background: "#0d1117", border: "1px solid #1e293b", borderRadius: 18, overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "32px 36px", borderBottom: "1px solid #1e293b", background: `linear-gradient(135deg,${e.color}08,transparent)`, display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <h2 style={{ fontSize: 26, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Playfair Display',serif" }}>{e.company}</h2>
              <Tag label={e.tag} color={e.color} />
            </div>
            <div style={{ fontSize: 15, color: "#94a3b8" }}>{e.role}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 14, color: "#64748b", marginBottom: 4 }}>{e.period}</div>
            <div style={{ fontSize: 12, color: "#334155" }}>{e.location}</div>
          </div>
        </div>

        {/* Metrics */}
        <div style={{ padding: "24px 36px", borderBottom: "1px solid #1e293b", display: "flex", gap: 16, flexWrap: "wrap" }}>
          {e.highlights.map((h, j) => (
            <div key={j} className="metric-card" style={{ flex: "1 1 160px", background: "#030712", borderRadius: 12, padding: "20px 22px", border: `1px solid ${e.color}30` }}>
              <div style={{ fontSize: 32, fontWeight: 700, color: e.color, fontFamily: "'Playfair Display',serif", lineHeight: 1 }}>{h.metric}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#cbd5e1", marginTop: 6 }}>{h.label}</div>
              <div style={{ fontSize: 11, color: "#475569", marginTop: 4, lineHeight: 1.5 }}>{h.detail}</div>
            </div>
          ))}
        </div>

        {/* Bullets */}
        <div style={{ padding: "28px 36px", borderBottom: "1px solid #1e293b" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.12em", fontWeight: 700, color: "#334155", textTransform: "uppercase", marginBottom: 18 }}>Key Contributions</div>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
            {e.bullets.map((b, j) => (
              <li key={j} style={{ display: "flex", gap: 14, fontSize: 14, color: "#94a3b8", lineHeight: 1.7 }}>
                <span style={{ color: e.color, marginTop: 5, flexShrink: 0 }}>▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div style={{ padding: "20px 36px" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.12em", fontWeight: 700, color: "#334155", textTransform: "uppercase", marginBottom: 12 }}>Technologies</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {e.tech.map(t => <Pill key={t} label={t} />)}
          </div>
        </div>
      </div>

      {/* Career Timeline */}
      <div style={{ marginTop: 56 }}>
        <div style={{ fontSize: 11, letterSpacing: "0.14em", fontWeight: 700, color: "#334155", textTransform: "uppercase", marginBottom: 28 }}>Career Timeline</div>
        <div style={{ position: "relative", display: "flex", alignItems: "flex-start" }}>
          <div style={{ position: "absolute", left: 0, right: 0, height: 1, background: "#1e293b", top: 5, zIndex: 0 }} />
          {[
            ["Sep 2020", "Joined Trigent"],
            ["Jul 2023", "Left Trigent"],
            ["Aug 2023", "SJSU MSc"],
            ["May 2025", "Graduated"],
            ["Jul 2025", "Joined PNC"],
          ].map(([yr, lb], i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 1 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#0ea5e9", border: "2px solid #030712", marginBottom: 10 }} />
              <div style={{ fontSize: 10, fontWeight: 700, color: "#0ea5e9", textAlign: "center" }}>{yr}</div>
              <div style={{ fontSize: 10, color: "#475569", textAlign: "center", marginTop: 3, lineHeight: 1.4, maxWidth: 70 }}>{lb}</div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

/* PROJECTS PAGE */
function ProjectsPage() {
  const [open, setOpen] = useState(null);
  const navigate = useNavigate();
  return (
    <PageShell>
      <PageHead
        eyebrow="Portfolio"
        title="Projects"
        accent="#0ea5e9"
        subtitle="End-to-end AI/ML and cloud systems built for real-world impact."
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {projects.map((p, i) => (
          <div key={i} style={{ background: "#0d1117", border: "1px solid #1e293b", borderRadius: 18, overflow: "hidden" }}>
            <div
              className="proj-header"
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                padding: "28px 32px",
                borderBottom: open === i ? "1px solid #1e293b" : "none",
                background: open === i ? `${p.color}08` : "transparent",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
                <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 36, lineHeight: 1 }}>{p.icon}</span>
                  <div>
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9", marginBottom: 6, fontFamily: "'Playfair Display',serif" }}>{p.title}</h3>
                    <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.5, marginBottom: 12 }}>{p.summary}</p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {p.tags.map(t => <Tag key={t} label={t} color={p.color} />)}
                    </div>
                  </div>
                </div>
                <div style={{ width: 34, height: 34, borderRadius: "50%", border: `1px solid ${p.color}40`, display: "flex", alignItems: "center", justifyContent: "center", color: p.color, fontSize: 20, flexShrink: 0 }}>
                  {open === i ? "−" : "+"}
                </div>
              </div>
            </div>
            {open === i && (
              <div className="fade-in" style={{ padding: "28px 32px" }}>
                <div style={{ fontSize: 11, letterSpacing: "0.12em", fontWeight: 700, color: "#334155", textTransform: "uppercase", marginBottom: 16 }}>Technical Details</div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
                  {p.points.map((pt, j) => (
                    <li key={j} style={{ display: "flex", gap: 14, fontSize: 14, color: "#94a3b8", lineHeight: 1.7 }}>
                      <span style={{ color: p.color, marginTop: 5, flexShrink: 0 }}>▸</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ fontSize: 11, letterSpacing: "0.12em", fontWeight: 700, color: "#334155", textTransform: "uppercase", marginBottom: 12 }}>Stack</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {p.tech.map(t => <Pill key={t} label={t} />)}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40, background: "#0d1117", border: "1px solid #1e293b", borderRadius: 14, padding: "24px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#e2e8f0", marginBottom: 4 }}>Want to see the full tech stack?</div>
          <div style={{ fontSize: 13, color: "#475569" }}>Browse all frameworks, tools & languages used.</div>
        </div>
        <button onClick={() => navigate("/skills")} style={{
          padding: "11px 22px", borderRadius: 9, border: "none", cursor: "pointer",
          background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)", color: "#fff",
          fontWeight: 600, fontSize: 13, fontFamily: "inherit",
        }}>View Skills →</button>
      </div>
    </PageShell>
  );
}

/* CONTACT PAGE */
function ContactPage() {
  const [copied, setCopied] = useState(false);
  const copyEmail = () => {
    navigator.clipboard.writeText("akhilandeswari1620@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };
  return (
    <PageShell>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <PageHead
          eyebrow="Get in Touch"
          title="Let's Build Something"
          accent="#0ea5e9"
          subtitle="I'm actively open to full-time roles in software engineering, cloud architecture, and AI/ML systems."
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 48 }}>
          {/* Email */}
          <div className="copy-row" onClick={copyEmail} style={{ display: "flex", alignItems: "center", gap: 18, background: "#0d1117", border: "1px solid #1e293b", borderRadius: 14, padding: "20px 24px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "#0ea5e915", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>📧</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "#475569", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Email</div>
              <div style={{ fontSize: 14, color: "#94a3b8" }}>akhilandeswari1620@gmail.com</div>
            </div>
            <div style={{ padding: "6px 14px", borderRadius: 7, fontSize: 12, fontWeight: 600, background: copied ? "#22c55e20" : "#0ea5e915", color: copied ? "#22c55e" : "#0ea5e9", border: `1px solid ${copied ? "#22c55e40" : "#0ea5e930"}`, transition: "all 0.3s" }}>
              {copied ? "✓ Copied!" : "Copy"}
            </div>
          </div>

          {/* Phone */}
          <div style={{ display: "flex", alignItems: "center", gap: 18, background: "#0d1117", border: "1px solid #1e293b", borderRadius: 14, padding: "20px 24px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "#8b5cf615", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>📱</div>
            <div>
              <div style={{ fontSize: 11, color: "#475569", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Phone</div>
              <div style={{ fontSize: 14, color: "#94a3b8" }}>+1 (408) 647-4326</div>
            </div>
          </div>

          {/* LinkedIn */}
          <a href="https://www.linkedin.com/in/akhilandeswari-battineni" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 18, background: "#0d1117", border: "1px solid #1e293b", borderRadius: 14, padding: "20px 24px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "#0ea5e915", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🔗</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "#475569", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>LinkedIn</div>
              <div style={{ fontSize: 14, color: "#94a3b8" }}>linkedin.com/in/akhilandeswari-battineni</div>
            </div>
            <div style={{ fontSize: 13, color: "#475569" }}>↗</div>
          </a>

          {/* Location */}
          <div style={{ display: "flex", alignItems: "center", gap: 18, background: "#0d1117", border: "1px solid #1e293b", borderRadius: 14, padding: "20px 24px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "#8b5cf615", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>📍</div>
            <div>
              <div style={{ fontSize: 11, color: "#475569", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Location</div>
              <div style={{ fontSize: 14, color: "#94a3b8" }}>USA</div>
            </div>
          </div>
        </div>

        {/* Availability card */}
        <div style={{ background: "linear-gradient(135deg,#0ea5e910,#8b5cf610)", border: "1px solid #0ea5e930", borderRadius: 14, padding: "28px 32px", marginBottom: 60 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div className="glow-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", marginTop: 6, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#e2e8f0", marginBottom: 8 }}>Currently Available</div>
              <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7, marginBottom: 14 }}>
                Looking for full-time roles in software engineering, distributed systems, or AI/ML. Based in USA. Experienced in banking and retail domains. MSc Software Engineering from San Jose State University.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["Software Engineering", "Cloud / AWS", "AI & ML", "Microservices", "Distributed Systems"].map(t => (
                  <Tag key={t} label={t} color="#0ea5e9" />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ textAlign: "center", paddingTop: 24, borderTop: "1px solid #1e293b" }}>
          <span style={{ fontSize: 12, color: "#1e293b" }}>© 2025 Akhilandeswari Battineni</span>
        </div>
      </div>
    </PageShell>
  );
}

/* ROOT */
export default function App() {
  return (
    <Router>
      <style>{GLOBAL_CSS}</style>
      <div style={{ background: "#030712", minHeight: "100vh" }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
    </Router>
  );
}
