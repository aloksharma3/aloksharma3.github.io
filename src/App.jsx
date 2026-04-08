import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] },
});

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { rootMargin: "-80px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

function Reveal({ children, delay = 0, y = 24 }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] }}>
      {children}
    </motion.div>
  );
}

const experiences = [
  {
    company: "Schneider Electric",
    title: "Deputy Manager — ML & Energy Analytics",
    period: "Jul 2022 — Dec 2024",
    location: "Mumbai, India",
    desc: "Engineered ML forecasting pipelines (ARIMA, XGBoost, LSTM) achieving 8% MAPE on 24-hour energy demand. Built BERT-based NLP chatbot for natural-language operational queries. Automated ETL from Modbus/MQTT/OPC-UA into PostgreSQL and MongoDB, cutting turnaround by 35%. Deployed inference into production EMS via REST APIs for 50+ enterprise clients.",
    tags: ["PyTorch", "XGBoost", "BERT", "FastAPI", "OPC UA", "PostgreSQL", "AWS"],
  },
  {
    company: "NCDEX",
    title: "Senior Executive — Data Engineering",
    period: "Apr 2021 — Jun 2022",
    location: "Mumbai, India",
    desc: "Architected AWS S3 and Lambda pipelines for real-time commodity market data, reducing ETL latency by 60%. Built secure backend services in C# and Oracle DB for high-throughput transaction processing.",
    tags: ["AWS Lambda", "S3", "C#/.NET", "Oracle DB"],
  },
  {
    company: "L&T Electrical",
    title: "Python Developer & SCADA Engineer",
    period: "Aug 2018 — Mar 2021",
    location: "Mumbai, India",
    desc: "Engineered Python automation libraries, PyQt5 SCADA/HMI dashboards, and industrial protocol handlers across 12 teams. Integrated 200+ PLCs and IoT devices via Modbus, IEC 61850, and S7. Demonstrated SmartComm SCADA at ELECRAMA 2020.",
    tags: ["Python", "PyQt5", "Modbus", "IEC 61850", "Siemens TIA"],
  },
];

const projects = [
  {
    title: "Bearing Mind",
    sub: "Multi-Agent Predictive Maintenance",
    desc: "LangGraph-orchestrated multi-agent system on NASA IMS bearing dataset. ResNet18 fault classification, LSTM RUL prediction, SHAP explainability, and RAG maintenance planning.",
    metrics: [["5", "Agents"], [">95%", "Accuracy"], ["40+", "Features"]],
    tag: "LangGraph",
    link: "https://github.com/aloksharma3",
  },
  {
    title: "CAISO Forecasting",
    sub: "Energy Demand Prediction",
    desc: "Benchmarked SARIMAX, XGBoost, LSTM, and Chronos-2 on California ISO load data with fair evaluation methodology eliminating data leakage across architectures.",
    metrics: [["4", "Models"], ["~8%", "Best MAPE"]],
    tag: "Time Series",
    link: "https://github.com/aloksharma3",
  },
  {
    title: "Energy Trading Platform",
    sub: "ML-Powered Market Intelligence",
    desc: "Event-driven platform with FastAPI, Docker, Streamlit. XGBoost + Random Forest ensemble over live ERCOT feeds with LangChain RAG for regulatory signal synthesis.",
    metrics: [["12%", "MAPE"], ["1500+", "Intervals"]],
    tag: "RAG + ML",
    link: "https://github.com/aloksharma3",
  },
  {
    title: "BESS Optimizer",
    sub: "Battery Storage Dispatch",
    desc: "Battery storage dispatch with PyBaMM modeling, LP with SOC constraints, degradation modeling, and real-time ERCOT price integration via Docker microservices.",
    metrics: [["LP", "Solver"], ["15min", "Retrain"]],
    tag: "Optimization",
    link: "https://github.com/aloksharma3",
  },
  {
    title: "AI Scientist",
    sub: "Capstone HPC Research",
    desc: "Sakana AI Scientist v2 on Northeastern's Discovery cluster (SLURM) for LLM-powered anomaly detection in industrial IoT. Automated end-to-end research paper generation.",
    metrics: [["HPC", "SLURM"], ["Auto", "Paper Gen"]],
    tag: "Research",
  },
  {
    title: "Caption-to-Image",
    sub: "Agentic Multimodal Pipeline",
    desc: "Multimodal pipeline with LLM reasoning, LangChain orchestration, Stable Diffusion XL + DALL·E, CLIP evaluation, and Grad-CAM visualization.",
    metrics: [["12pt", "FID Gain"], ["SDXL", "+ CLIP"]],
    tag: "GenAI",
  },
];

const skills = [
  { label: "ML / Deep Learning", tags: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "LSTM", "Transformers", "NLP", "Computer Vision", "Time-Series", "SHAP"] },
  { label: "LLM / Agentic AI", tags: ["LangChain", "LangGraph", "RAG", "Hugging Face", "Google ADK", "LLMs", "VLMs"] },
  { label: "Languages & Frameworks", tags: ["Python", "SQL", "C++", "C#/.NET", "FastAPI", "Django"] },
  { label: "Data & Cloud", tags: ["PostgreSQL", "MongoDB", "Oracle DB", "AWS (EC2, S3, Lambda)", "Docker", "Git", "Linux", "SLURM"] },
  { label: "Industrial / OT", tags: ["EcoStruxure", "PLC/SCADA", "OPC UA", "Modbus", "MQTT", "IEC 61850", "Industry 4.0"] },
  { label: "Domain", tags: ["Energy Forecasting", "Predictive Maintenance", "Grid Modernization", "BESS", "Historian Systems"] },
];

export default function App() {
  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif", background: "#FBFBFD", color: "#1D1D1F", overflowX: "hidden" }}>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        height: 52, display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 2.5rem",
        background: "rgba(251,251,253,0.72)", backdropFilter: "saturate(180%) blur(20px)",
        borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
        <span style={{ fontSize: "1rem", fontWeight: 600, letterSpacing: "-0.3px" }}>Alok Sharma</span>
        <div style={{ display: "flex", gap: "2rem" }}>
          {["Projects", "Experience", "Skills", "Education", "Contact"].map(s => (
            <a key={s} href={`#${s.toLowerCase()}`}
              style={{ fontSize: "0.8rem", color: "#6E6E73", textDecoration: "none", fontWeight: 400, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#1D1D1F"}
              onMouseLeave={e => e.target.style.color = "#6E6E73"}>
              {s}
            </a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", textAlign: "center",
        padding: "7rem 2rem 4rem" }}>
        <motion.p {...fade(0.1)} style={{ fontSize: "1.1rem", color: "#0071E3", fontWeight: 500, marginBottom: "1.2rem", letterSpacing: "-0.1px" }}>
          AI / ML Engineer
        </motion.p>
        <motion.h1 {...fade(0.2)} style={{ fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 700,
          letterSpacing: "-3px", lineHeight: 1.05, maxWidth: 900, marginBottom: "1.5rem" }}>
          Building AI that works in the real world.
        </motion.h1>
        <motion.p {...fade(0.35)} style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)", color: "#6E6E73",
          maxWidth: 640, lineHeight: 1.6, fontWeight: 400, marginBottom: "3rem" }}>
          6+ years deploying ML systems across energy grids, manufacturing, and critical infrastructure.
          Currently pursuing M.S. in Applied Machine Intelligence at Northeastern.
        </motion.p>
        <motion.div {...fade(0.5)} style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "5rem" }}>
          <a href="#projects" style={{ background: "#0071E3", color: "#fff", padding: "0.85rem 1.8rem",
            borderRadius: 980, fontSize: "0.95rem", fontWeight: 500, textDecoration: "none",
            transition: "background 0.2s" }}
            onMouseEnter={e => e.target.style.background = "#0077ED"}
            onMouseLeave={e => e.target.style.background = "#0071E3"}>
            View Projects
          </a>
          <a href="mailto:aloksharma2805@gmail.com" style={{ background: "transparent", color: "#0071E3",
            padding: "0.85rem 1.8rem", borderRadius: 980, fontSize: "0.95rem", fontWeight: 500,
            textDecoration: "none", border: "1px solid #0071E3", transition: "all 0.2s" }}
            onMouseEnter={e => { e.target.style.background = "#0071E3"; e.target.style.color = "#fff"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#0071E3"; }}>
            Get in Touch
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div {...fade(0.65)} style={{ display: "flex", gap: 0, borderTop: "1px solid rgba(0,0,0,0.08)",
          borderBottom: "1px solid rgba(0,0,0,0.08)", width: "100%", maxWidth: 700 }}>
          {[["4.0", "GPA at Northeastern"], ["8%", "MAPE on Energy Forecast"], ["50+", "Enterprise Clients"], ["6+", "Years in Production"]].map(([val, label], i, arr) => (
            <div key={label} style={{ flex: 1, padding: "2rem 1rem", textAlign: "center",
              borderRight: i < arr.length - 1 ? "1px solid rgba(0,0,0,0.08)" : "none" }}>
              <div style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-1px", color: "#1D1D1F" }}>{val}</div>
              <div style={{ fontSize: "0.75rem", color: "#6E6E73", marginTop: "0.3rem", fontWeight: 400 }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* MY STORY */}
      <section style={{ padding: "7rem 2rem", background: "#FBFBFD", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: "0.8rem", color: "#0071E3", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "0.8rem" }}>My Story</p>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, letterSpacing: "-1.5px", marginBottom: "4rem" }}>Built in the field, not the lab.</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
            {/* Text */}
            <Reveal delay={0.05}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <p style={{ fontSize: "1rem", color: "#3A3A3C", lineHeight: 1.85, fontWeight: 400 }}>
                  I build ML systems that work in the real world — not just in notebooks. At Schneider Electric, I engineered demand forecasting pipelines (ARIMA, XGBoost, LSTM) that hit 8% MAPE on 24-hour energy predictions, deployed a BERT-based NLP chatbot for querying operational data in natural language, and automated ETL workflows that cut analytics turnaround by 35%.
                </p>
                <blockquote style={{ fontSize: "1.25rem", fontStyle: "italic", color: "#1D1D1F",
                  lineHeight: 1.55, padding: "1.2rem 0 1.2rem 1.5rem", margin: 0,
                  borderLeft: "3px solid #0071E3", fontWeight: 500 }}>
                  "Most AI engineers optimize metrics. I optimize systems that keep the lights on."
                </blockquote>
                <p style={{ fontSize: "1rem", color: "#3A3A3C", lineHeight: 1.85, fontWeight: 400 }}>
                  Before I touched a neural network, I spent years commissioning SCADA systems for 400KV substations and Mumbai Airport — infrastructure where a bad deployment isn't a rollback, it's a blackout. That gave me something most ML engineers lack: intuition for production constraints, real-time data integrity, and building trust with operators.
                </p>
                <p style={{ fontSize: "1rem", color: "#3A3A3C", lineHeight: 1.85, fontWeight: 400 }}>
                  I left a strong career in Mumbai to go deeper — pursuing a Master's in Applied Machine Intelligence at Northeastern (4.0 GPA), building multi-agent systems with LangGraph, and running LLM research on HPC clusters. The proudest moment before that leap: presenting our EcoStruxure AI platform at ELECRAMA 2023 to Schneider's global CEO, Jean-Pascal Tricoire.
                </p>
              </div>
            </Reveal>
            {/* Photos */}
            <Reveal delay={0.15}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", position: "sticky", top: "5.5rem" }}>
                <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.3 }}
                  style={{ borderRadius: 18, overflow: "hidden",
                    boxShadow: "0 4px 30px rgba(0,0,0,0.10)", position: "relative" }}>
                  <img src="/photo-main.jpeg" alt="ELECRAMA 2023 with Schneider Electric Global CEO"
                    style={{ width: "100%", display: "block", objectFit: "cover", aspectRatio: "4/3" }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0,
                    padding: "2rem 1.2rem 1rem",
                    background: "linear-gradient(transparent, rgba(0,0,0,0.65))",
                    color: "#fff", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.3px" }}>
                    ELECRAMA 2023 · With Schneider Electric Global CEO
                  </div>
                </motion.div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  {[
                    { src: "/photo-thumb1.jpeg", caption: "EcoStruxure AI Demo" },
                    { src: "/photo-thumb2.jpeg", caption: "L&T · SmartComm SCADA" },
                  ].map(({ src, caption }) => (
                    <motion.div key={caption} whileHover={{ y: -3 }} transition={{ duration: 0.25 }}
                      style={{ borderRadius: 12, overflow: "hidden",
                        boxShadow: "0 2px 16px rgba(0,0,0,0.08)", position: "relative" }}>
                      <img src={src} alt={caption}
                        style={{ width: "100%", display: "block", objectFit: "cover", aspectRatio: "16/10" }} />
                      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0,
                        padding: "1.2rem 0.7rem 0.5rem",
                        background: "linear-gradient(transparent, rgba(0,0,0,0.6))",
                        color: "#fff", fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.5px" }}>
                        {caption}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: "7rem 2rem", background: "#F5F5F7" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: "0.8rem", color: "#0071E3", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "0.8rem" }}>Experience</p>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, letterSpacing: "-1.5px", marginBottom: "4rem" }}>Where I've built things.</h2>
          </Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {experiences.map((exp, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div whileHover={{ scale: 1.005 }} transition={{ duration: 0.2 }}
                  style={{ background: "#fff", borderRadius: 18, padding: "2.5rem",
                    boxShadow: "0 2px 20px rgba(0,0,0,0.04)", cursor: "default" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
                    <div>
                      <div style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.3px" }}>{exp.company}</div>
                      <div style={{ fontSize: "0.95rem", color: "#1D1D1F", fontWeight: 500, marginTop: "0.15rem" }}>{exp.title}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "0.8rem", color: "#6E6E73" }}>{exp.period}</div>
                      <div style={{ fontSize: "0.8rem", color: "#6E6E73" }}>{exp.location}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: "0.92rem", color: "#3A3A3C", lineHeight: 1.75, fontWeight: 400, marginBottom: "1.2rem" }}>{exp.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {exp.tags.map(t => (
                      <span key={t} style={{ fontSize: "0.72rem", padding: "0.3rem 0.75rem", borderRadius: 980,
                        background: "#F5F5F7", color: "#3A3A3C", fontWeight: 500 }}>{t}</span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "7rem 2rem", background: "#FBFBFD" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: "0.8rem", color: "#0071E3", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "0.8rem" }}>Projects</p>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, letterSpacing: "-1.5px", marginBottom: "4rem" }}>Things I've shipped.</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.2rem" }}>
            {projects.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <motion.div whileHover={{ y: -4, boxShadow: "0 8px 40px rgba(0,0,0,0.1)" }}
                  transition={{ duration: 0.25 }}
                  style={{ background: "#fff", borderRadius: 18, padding: "2rem",
                    boxShadow: "0 2px 20px rgba(0,0,0,0.04)", height: "100%",
                    display: "flex", flexDirection: "column", cursor: "default" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
                    <span style={{ fontSize: "0.68rem", fontWeight: 600, padding: "0.25rem 0.6rem",
                      borderRadius: 980, background: "#F0F7FF", color: "#0071E3", letterSpacing: "0.3px" }}>{p.tag}</span>
                  </div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.4px", marginBottom: "0.2rem" }}>{p.title}</h3>
                  <p style={{ fontSize: "0.78rem", color: "#0071E3", fontWeight: 500, marginBottom: "0.9rem" }}>{p.sub}</p>
                  <p style={{ fontSize: "0.88rem", color: "#3A3A3C", lineHeight: 1.7, flex: 1, marginBottom: "1.5rem" }}>{p.desc}</p>
                  <div style={{ display: "flex", gap: "1.5rem", paddingTop: "1rem", borderTop: "1px solid #F5F5F7" }}>
                    {p.metrics.map(([val, label]) => (
                      <div key={label}>
                        <div style={{ fontSize: "1rem", fontWeight: 700, letterSpacing: "-0.5px" }}>{val}</div>
                        <div style={{ fontSize: "0.68rem", color: "#6E6E73", fontWeight: 400 }}>{label}</div>
                      </div>
                    ))}
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noreferrer"
                        style={{ marginLeft: "auto", fontSize: "0.78rem", color: "#0071E3",
                          textDecoration: "none", fontWeight: 500, alignSelf: "center" }}>
                        GitHub →
                      </a>
                    )}
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "7rem 2rem", background: "#1D1D1F" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: "0.8rem", color: "#0071E3", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "0.8rem" }}>Skills</p>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, letterSpacing: "-1.5px", color: "#F5F5F7", marginBottom: "4rem" }}>The full stack.</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.2rem" }}>
            {skills.map(({ label, tags }, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div style={{ background: "#2C2C2E", borderRadius: 18, padding: "1.8rem" }}>
                  <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#0071E3",
                    textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "1rem" }}>{label}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {tags.map(t => (
                      <span key={t} style={{ fontSize: "0.72rem", padding: "0.3rem 0.75rem", borderRadius: 980,
                        background: "#3A3A3C", color: "#E5E5EA", fontWeight: 400 }}>{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" style={{ padding: "7rem 2rem", background: "#F5F5F7" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: "0.8rem", color: "#0071E3", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "0.8rem" }}>Education</p>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, letterSpacing: "-1.5px", marginBottom: "4rem" }}>The foundation.</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: "1.2rem" }}>
            {[
              { deg: "M.S. Applied Machine Intelligence", school: "Northeastern University", period: "Jan 2025 — Mar 2026 · Boston, MA", gpa: "4.00 / 4.00", info: "Application of AI, Data Management & Big Data, Enterprise Architecture. Capstone: LLM-powered anomaly detection on HPC via Sakana AI Scientist." },
              { deg: "B.Tech Electrical & Electronics", school: "SRM University", period: "Jul 2014 — May 2018 · Chennai, India", info: "Linear Algebra, Data Structures, Digital Electronics, Microcontrollers, Machine Learning. Foundation for a career in industrial automation and applied AI." },
            ].map(({ deg, school, period, gpa, info }, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ scale: 1.005 }} transition={{ duration: 0.2 }}
                  style={{ background: "#fff", borderRadius: 18, padding: "2.5rem",
                    boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}>
                  {gpa && (
                    <span style={{ display: "inline-block", fontSize: "0.68rem", fontWeight: 600,
                      padding: "0.25rem 0.6rem", borderRadius: 980, background: "#F0F7FF",
                      color: "#0071E3", marginBottom: "1rem" }}>GPA {gpa}</span>
                  )}
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.4px", marginBottom: "0.3rem" }}>{deg}</h3>
                  <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "#0071E3", marginBottom: "0.3rem" }}>{school}</p>
                  <p style={{ fontSize: "0.78rem", color: "#6E6E73", marginBottom: "1rem" }}>{period}</p>
                  <p style={{ fontSize: "0.88rem", color: "#3A3A3C", lineHeight: 1.7 }}>{info}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "8rem 2rem", background: "#FBFBFD", textAlign: "center" }}>
        <Reveal>
          <p style={{ fontSize: "0.8rem", color: "#0071E3", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "1rem" }}>Contact</p>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 700, letterSpacing: "-2px", lineHeight: 1.1, maxWidth: 700, margin: "0 auto 1.5rem" }}>
            Let's build what's next.
          </h2>
          <p style={{ fontSize: "1.1rem", color: "#6E6E73", maxWidth: 500, margin: "0 auto 3rem", lineHeight: 1.6 }}>
            Open to AI/ML Engineering, Industrial AI, and Energy Systems roles.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:aloksharma2805@gmail.com"
              style={{ background: "#0071E3", color: "#fff", padding: "0.85rem 1.8rem",
                borderRadius: 980, fontSize: "0.95rem", fontWeight: 500, textDecoration: "none" }}>
              aloksharma2805@gmail.com
            </a>
            {[
              { label: "LinkedIn", href: "https://linkedin.com/in/aloksharma28" },
              { label: "GitHub", href: "https://github.com/aloksharma3" },
              { label: "857-763-6507", href: "tel:+18577636507" },
            ].map(({ label, href }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                style={{ background: "transparent", color: "#0071E3", padding: "0.85rem 1.8rem",
                  borderRadius: 980, fontSize: "0.95rem", fontWeight: 500, textDecoration: "none",
                  border: "1px solid #0071E3", transition: "all 0.2s" }}
                onMouseEnter={e => { e.target.style.background = "#0071E3"; e.target.style.color = "#fff"; }}
                onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#0071E3"; }}>
                {label}
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "1.5rem 2.5rem", borderTop: "1px solid rgba(0,0,0,0.08)",
        display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.75rem", color: "#6E6E73" }}>© 2026 Alok Sharma</span>
        <span style={{ fontSize: "0.75rem", color: "#6E6E73" }}>Boston, MA</span>
      </footer>

    </div>
  );
}
