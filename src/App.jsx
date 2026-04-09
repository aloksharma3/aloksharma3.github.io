import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

/* ── useInView (native) ── */
function useInView(ref, rootMargin = "-80px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/* ── Animated counter ── */
function Counter({ to, duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, "-40px");
  useEffect(() => {
    if (!inView) return;
    const num = parseFloat(to);
    const isFloat = to.includes(".");
    let start = 0;
    const step = num / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= num) { setCount(isFloat ? num.toFixed(1) : num); clearInterval(timer); }
      else setCount(isFloat ? start.toFixed(1) : Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, to, duration]);
  return <span ref={ref}>{count}</span>;
}

/* ── Reveal on scroll ── */
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const slideUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
});

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <motion.div ref={ref} className={className}
      initial="hidden" animate={inView ? "show" : "hidden"}
      variants={slideUp(delay)}>
      {children}
    </motion.div>
  );
}

function RevealList({ children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <motion.div ref={ref} className={className}
      initial="hidden" animate={inView ? "show" : "hidden"}
      variants={stagger}>
      {children}
    </motion.div>
  );
}

/* ── Data ── */
const NAV = ["Story", "Experience", "Projects", "Skills", "Education", "Contact"];

const STATS = [
  { val: "4.0", suffix: "", label: "GPA · Northeastern" },
  { val: "8", suffix: "%", label: "MAPE · Energy Forecast" },
  { val: "50", suffix: "+", label: "Enterprise Clients" },
  { val: "6", suffix: "+", label: "Years in Production" },
];

const EXPERIENCE = [
  {
    company: "Schneider Electric", role: "Deputy Manager — ML & Energy Analytics",
    period: "Jul 2022 — Dec 2024", location: "Mumbai, India",
    color: "#22d3ee",
    desc: "Engineered ML forecasting pipelines (ARIMA, XGBoost, LSTM) achieving 8% MAPE on 24-hour energy demand. Built BERT-based NLP chatbot for natural-language operational queries. Automated ETL from Modbus/MQTT/OPC-UA into PostgreSQL and MongoDB, cutting turnaround by 35%. Deployed inference into production EMS via REST APIs for 50+ enterprise clients. Presented AI platform at ELECRAMA 2023.",
    tags: ["PyTorch", "XGBoost", "BERT", "FastAPI", "OPC UA", "PostgreSQL", "AWS"],
  },
  {
    company: "NCDEX", role: "Senior Executive — Data Engineering",
    period: "Apr 2021 — Jun 2022", location: "Mumbai, India",
    color: "#a78bfa",
    desc: "Architected AWS S3 and Lambda pipelines for real-time commodity market data, reducing ETL latency by 60%. Built secure backend services in C# and Oracle DB for high-throughput transaction processing.",
    tags: ["AWS Lambda", "S3", "C#/.NET", "Oracle DB"],
  },
  {
    company: "L&T Electrical", role: "Python Developer & SCADA Engineer",
    period: "Aug 2018 — Mar 2021", location: "Mumbai, India",
    color: "#34d399",
    desc: "Engineered Python automation libraries, PyQt5 SCADA/HMI dashboards, and industrial protocol handlers across 12 teams. Integrated 200+ PLCs and IoT devices via Modbus, IEC 61850, and S7. Demonstrated SmartComm SCADA at ELECRAMA 2020.",
    tags: ["Python", "PyQt5", "Modbus", "IEC 61850", "Siemens TIA"],
  },
];

const PROJECTS = [
  { icon: "🔧", badge: "LangGraph", badgeColor: "#6366f1", title: "Bearing Mind", sub: "Multi-Agent Predictive Maintenance", desc: "LangGraph-orchestrated multi-agent system on NASA IMS bearing dataset. ResNet18 fault classification, LSTM RUL prediction, SHAP explainability, and RAG maintenance planning.", metrics: [["5", "Agents"], [">95%", "Accuracy"], ["40+", "Features"]], link: "https://github.com/aloksharma3" },
  { icon: "⚡", badge: "Time Series", badgeColor: "#0ea5e9", title: "CAISO Forecasting", sub: "Energy Demand Prediction", desc: "Benchmarked SARIMAX, XGBoost, LSTM, and Chronos-2 on California ISO load data with fair evaluation methodology eliminating data leakage.", metrics: [["4", "Models"], ["~8%", "Best MAPE"]], link: "https://github.com/aloksharma3" },
  { icon: "📈", badge: "RAG + ML", badgeColor: "#10b981", title: "Energy Trading Platform", sub: "ML-Powered Market Intelligence", desc: "Event-driven platform with FastAPI, Docker, Streamlit. XGBoost + Random Forest ensemble over live ERCOT feeds with LangChain RAG for regulatory signal synthesis.", metrics: [["12%", "MAPE"], ["1500+", "Intervals"]], link: "https://github.com/aloksharma3" },
  { icon: "🔋", badge: "Optimization", badgeColor: "#f59e0b", title: "BESS Optimizer", sub: "Battery Storage Dispatch", desc: "Battery storage dispatch with PyBaMM modeling, LP with SOC constraints, degradation modeling, and real-time ERCOT price integration via Docker microservices.", metrics: [["LP", "Solver"], ["15min", "Retrain"]], link: "https://github.com/aloksharma3" },
  { icon: "🧪", badge: "HPC Research", badgeColor: "#8b5cf6", title: "AI Scientist", sub: "Capstone Research", desc: "Sakana AI Scientist v2 on Northeastern's Discovery cluster (SLURM) for LLM-powered anomaly detection in industrial IoT. Automated end-to-end research paper generation.", metrics: [["HPC", "SLURM"], ["Auto", "Paper Gen"]] },
  { icon: "🖼", badge: "GenAI", badgeColor: "#ec4899", title: "Caption-to-Image", sub: "Agentic Multimodal Pipeline", desc: "Multimodal pipeline with LLM reasoning, LangChain orchestration, Stable Diffusion XL + DALL·E, CLIP evaluation, and Grad-CAM visualization.", metrics: [["12pt", "FID Gain"], ["SDXL", "+ CLIP"]] },
];

const SKILLS = [
  { label: "ML / Deep Learning", icon: "🧠", tags: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "LSTM", "Transformers", "NLP", "Computer Vision", "Time-Series", "SHAP"] },
  { label: "LLM / Agentic AI", icon: "🤖", tags: ["LangChain", "LangGraph", "RAG", "Hugging Face", "Google ADK", "LLMs", "VLMs"] },
  { label: "Languages & Frameworks", icon: "💻", tags: ["Python", "SQL", "C++", "C#/.NET", "FastAPI", "Django"] },
  { label: "Data & Cloud", icon: "☁️", tags: ["PostgreSQL", "MongoDB", "Oracle DB", "AWS (EC2, S3, Lambda)", "Docker", "Git", "Linux", "SLURM"] },
  { label: "Industrial / OT", icon: "⚙️", tags: ["EcoStruxure", "PLC/SCADA", "OPC UA", "Modbus", "MQTT", "IEC 61850", "Industry 4.0"] },
  { label: "Domain Expertise", icon: "⚡", tags: ["Energy Forecasting", "Predictive Maintenance", "Grid Modernization", "BESS", "Historian Systems"] },
];

/* ── App ── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ background: "#030308", minHeight: "100vh", color: "#fff" }}>

      {/* ── NAV ── */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          height: 56,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 2.5rem",
          background: scrolled ? "rgba(3,3,8,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
          transition: "all 0.4s ease",
        }}>
        <motion.span whileHover={{ scale: 1.04 }} style={{ fontWeight: 700, fontSize: "1rem", cursor: "default", letterSpacing: "-0.3px" }}>
          <span className="gradient-text-blue">Alok</span> Sharma
        </motion.span>
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {NAV.map(s => (
            <a key={s} href={`#${s.toLowerCase()}`}
              style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontWeight: 400, transition: "color 0.2s", letterSpacing: "0.3px" }}
              onMouseEnter={e => e.target.style.color = "#fff"}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}>
              {s}
            </a>
          ))}
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            href="mailto:aloksharma2805@gmail.com"
            style={{ fontSize: "0.78rem", fontWeight: 600, padding: "0.45rem 1.1rem",
              borderRadius: 999, background: "linear-gradient(135deg,#6366f1,#818cf8)",
              color: "#fff", textDecoration: "none", letterSpacing: "0.2px",
              boxShadow: "0 0 20px rgba(99,102,241,0.35)" }}>
            Hire Me
          </motion.a>
        </div>
      </motion.nav>

      {/* ── HERO ── */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", textAlign: "center",
        padding: "8rem 2rem 5rem", position: "relative", overflow: "hidden" }}>

        {/* Background orbs */}
        <div className="orb" style={{ width: 600, height: 600, background: "rgba(99,102,241,0.12)", top: "10%", left: "20%", animationDelay: "0s" }} />
        <div className="orb" style={{ width: 400, height: 400, background: "rgba(139,92,246,0.1)", top: "30%", right: "10%", animationDelay: "2s" }} />
        <div className="orb" style={{ width: 300, height: 300, background: "rgba(34,211,238,0.07)", bottom: "20%", left: "10%", animationDelay: "1s" }} />

        {/* Grid overlay */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: 999, padding: "0.35rem 1rem", marginBottom: "2rem",
            fontSize: "0.75rem", color: "#a5b4fc", fontWeight: 500, letterSpacing: "0.5px" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#6366f1", boxShadow: "0 0 8px #6366f1", display: "inline-block", animation: "pulse-glow 2s ease infinite" }} />
          Available for opportunities
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontSize: "clamp(2.8rem, 8vw, 6.5rem)", fontWeight: 800,
            letterSpacing: "-4px", lineHeight: 1.0, maxWidth: 950, marginBottom: "1.8rem",
            position: "relative", zIndex: 1 }}>
          <span className="gradient-text">Building AI that works</span>
          <br />
          <span style={{ color: "rgba(255,255,255,0.9)" }}>in the real world.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", color: "rgba(255,255,255,0.45)",
            maxWidth: 580, lineHeight: 1.75, fontWeight: 400, marginBottom: "3rem", position: "relative", zIndex: 1 }}>
          AI/ML Engineer with 6+ years deploying at scale across energy grids, manufacturing, and critical infrastructure.
          Currently M.S. @ <span style={{ color: "#a5b4fc" }}>Northeastern · GPA 4.0</span>.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "6rem", position: "relative", zIndex: 1 }}>
          <motion.a whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(99,102,241,0.5)" }} whileTap={{ scale: 0.97 }}
            href="#projects"
            style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff",
              padding: "0.85rem 2rem", borderRadius: 999, fontSize: "0.95rem", fontWeight: 600,
              textDecoration: "none", boxShadow: "0 0 20px rgba(99,102,241,0.3)" }}>
            View Projects
          </motion.a>
          <motion.a whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.4)" }} whileTap={{ scale: 0.97 }}
            href="#story"
            style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.8)",
              padding: "0.85rem 2rem", borderRadius: 999, fontSize: "0.95rem", fontWeight: 500,
              textDecoration: "none", border: "1px solid rgba(255,255,255,0.1)", transition: "border-color 0.3s" }}>
            My Story
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          style={{ display: "flex", gap: 0, borderTop: "1px solid rgba(255,255,255,0.06)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            width: "100%", maxWidth: 680, position: "relative", zIndex: 1 }}>
          {STATS.map(({ val, suffix, label }, i) => (
            <motion.div key={label} whileHover={{ background: "rgba(99,102,241,0.05)" }}
              style={{ flex: 1, padding: "2rem 0.5rem", textAlign: "center",
                borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                transition: "background 0.3s" }}>
              <div style={{ fontSize: "2.2rem", fontWeight: 800, letterSpacing: "-1.5px", color: "#fff" }}>
                <Counter to={val} />{suffix}
              </div>
              <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", marginTop: "0.3rem", letterSpacing: "0.3px" }}>{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── MY STORY ── */}
      <section id="story" style={{ padding: "8rem 2rem", position: "relative" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: "0.72rem", color: "#6366f1", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.8rem" }}>00 — My Story</p>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, letterSpacing: "-2px", marginBottom: "4rem", lineHeight: 1.1 }}>
              Built in the <span className="gradient-text">field, not the lab.</span>
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {[
                "I build ML systems that work in the real world — not just in notebooks. At Schneider Electric, I engineered demand forecasting pipelines (ARIMA, XGBoost, LSTM) that hit 8% MAPE on 24-hour energy predictions, deployed a BERT-based NLP chatbot, and automated ETL workflows that cut analytics turnaround by 35%.",
                "Before I touched a neural network, I spent years commissioning SCADA systems for 400KV substations and Mumbai Airport — infrastructure where a bad deployment isn't a rollback, it's a blackout. That gave me something most ML engineers lack: intuition for production constraints and real-time data integrity.",
                "I left a strong career in Mumbai to go deeper — pursuing a Master's in Applied Machine Intelligence at Northeastern (4.0 GPA), building multi-agent systems with LangGraph, and running LLM research on HPC clusters.",
              ].map((text, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <p style={{ fontSize: "0.97rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.9, fontWeight: 400 }}>{text}</p>
                </Reveal>
              ))}
              <Reveal delay={0.3}>
                <motion.blockquote whileHover={{ x: 6 }} transition={{ duration: 0.2 }}
                  style={{ fontSize: "1.15rem", fontStyle: "italic", fontWeight: 600,
                    color: "rgba(255,255,255,0.9)", lineHeight: 1.6,
                    padding: "1.2rem 0 1.2rem 1.5rem",
                    borderLeft: "3px solid #6366f1",
                    background: "rgba(99,102,241,0.05)", borderRadius: "0 12px 12px 0",
                    margin: "0.5rem 0" }}>
                  "Most AI engineers optimize metrics. I optimize systems that keep the lights on."
                </motion.blockquote>
              </Reveal>
            </div>

            {/* Photos */}
            <Reveal delay={0.15}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", position: "sticky", top: "5.5rem" }}>
                <motion.div whileHover={{ scale: 1.02, boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}
                  transition={{ duration: 0.3 }}
                  style={{ borderRadius: 16, overflow: "hidden", position: "relative",
                    border: "1px solid rgba(255,255,255,0.07)" }}>
                  <img src="/photo-main.jpeg" alt="ELECRAMA 2023"
                    style={{ width: "100%", display: "block", objectFit: "cover", aspectRatio: "4/3" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(3,3,8,0.85) 0%, transparent 50%)" }} />
                  <div style={{ position: "absolute", bottom: "1rem", left: "1.2rem",
                    fontSize: "0.72rem", color: "rgba(255,255,255,0.8)", fontWeight: 500, letterSpacing: "0.3px" }}>
                    ELECRAMA 2023 · With Schneider Electric Global CEO
                  </div>
                </motion.div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  {[
                    { src: "/photo-thumb1.jpeg", cap: "EcoStruxure AI Demo" },
                    { src: "/photo-thumb2.jpeg", cap: "L&T · SmartComm SCADA" },
                  ].map(({ src, cap }) => (
                    <motion.div key={cap} whileHover={{ scale: 1.04, boxShadow: "0 10px 40px rgba(0,0,0,0.5)" }}
                      transition={{ duration: 0.25 }}
                      style={{ borderRadius: 12, overflow: "hidden", position: "relative",
                        border: "1px solid rgba(255,255,255,0.07)" }}>
                      <img src={src} alt={cap} style={{ width: "100%", display: "block", objectFit: "cover", aspectRatio: "16/10" }} />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(3,3,8,0.8) 0%, transparent 60%)" }} />
                      <div style={{ position: "absolute", bottom: "0.5rem", left: "0.7rem",
                        fontSize: "0.6rem", color: "rgba(255,255,255,0.75)", fontWeight: 500, letterSpacing: "0.5px" }}>{cap}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={{ padding: "8rem 2rem", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: "0.72rem", color: "#6366f1", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.8rem" }}>01 — Experience</p>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, letterSpacing: "-2px", marginBottom: "4rem" }}>
              Where I've <span className="gradient-text">built things.</span>
            </h2>
          </Reveal>

          <RevealList style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            {EXPERIENCE.map((exp, i) => (
              <motion.div key={i} variants={slideUp(i * 0.08)}
                whileHover={{ y: -2 }} className="card-glass"
                style={{ borderRadius: 16, padding: "2.2rem", position: "relative", overflow: "hidden" }}>
                {/* Accent line */}
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: exp.color, borderRadius: "16px 0 0 16px" }} />
                <div style={{ paddingLeft: "0.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
                    <div>
                      <span style={{ fontSize: "0.65rem", fontWeight: 700, color: exp.color, letterSpacing: "2px", textTransform: "uppercase" }}>{exp.company}</span>
                      <div style={{ fontSize: "1.05rem", fontWeight: 700, letterSpacing: "-0.4px", marginTop: "0.2rem" }}>{exp.role}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)" }}>{exp.period}</div>
                      <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.25)" }}>{exp.location}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.8, marginBottom: "1.2rem" }}>{exp.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {exp.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </motion.div>
            ))}
          </RevealList>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "8rem 2rem", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: "0.72rem", color: "#6366f1", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.8rem" }}>02 — Projects</p>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, letterSpacing: "-2px", marginBottom: "4rem" }}>
              Things I've <span className="gradient-text">shipped.</span>
            </h2>
          </Reveal>

          <RevealList style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "1.2rem" }}>
            {PROJECTS.map((p, i) => (
              <motion.div key={i} variants={slideUp(i * 0.06)}
                whileHover={{ y: -6, boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 30px ${p.badgeColor}18` }}
                className="card-glass"
                style={{ borderRadius: 16, padding: "1.8rem", display: "flex", flexDirection: "column",
                  cursor: "default", position: "relative", overflow: "hidden" }}>
                {/* Top glow */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${p.badgeColor}50, transparent)` }} />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
                  <span style={{ fontSize: "1.6rem" }}>{p.icon}</span>
                  <span style={{ fontSize: "0.6rem", fontWeight: 700, padding: "0.2rem 0.6rem",
                    borderRadius: 999, background: `${p.badgeColor}18`,
                    color: p.badgeColor, border: `1px solid ${p.badgeColor}35`, letterSpacing: "0.5px" }}>
                    {p.badge}
                  </span>
                </div>

                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, letterSpacing: "-0.3px", marginBottom: "0.25rem" }}>{p.title}</h3>
                <p style={{ fontSize: "0.72rem", color: p.badgeColor, fontWeight: 600, marginBottom: "0.9rem", opacity: 0.85 }}>{p.sub}</p>
                <p style={{ fontSize: "0.84rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.75, flex: 1, marginBottom: "1.5rem" }}>{p.desc}</p>

                <div style={{ display: "flex", gap: "1.5rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.05)", alignItems: "center" }}>
                  {p.metrics.map(([val, label]) => (
                    <div key={label}>
                      <div style={{ fontSize: "1rem", fontWeight: 800, letterSpacing: "-0.5px", color: "#fff" }}>{val}</div>
                      <div style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.5px", textTransform: "uppercase" }}>{label}</div>
                    </div>
                  ))}
                  {p.link && (
                    <motion.a whileHover={{ x: 3 }} href={p.link} target="_blank" rel="noreferrer"
                      style={{ marginLeft: "auto", fontSize: "0.72rem", color: "rgba(255,255,255,0.4)",
                        textDecoration: "none", fontWeight: 500, transition: "color 0.2s" }}
                      onMouseEnter={e => e.target.style.color = "#a5b4fc"}
                      onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}>
                      GitHub →
                    </motion.a>
                  )}
                </div>
              </motion.div>
            ))}
          </RevealList>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ padding: "8rem 2rem", borderTop: "1px solid rgba(255,255,255,0.04)", position: "relative" }}>
        <div className="orb" style={{ width: 500, height: 500, background: "rgba(99,102,241,0.07)", top: "20%", right: "-10%", animationDelay: "1s" }} />
        <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative" }}>
          <Reveal>
            <p style={{ fontSize: "0.72rem", color: "#6366f1", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.8rem" }}>03 — Skills</p>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, letterSpacing: "-2px", marginBottom: "4rem" }}>
              The full <span className="gradient-text">stack.</span>
            </h2>
          </Reveal>

          <RevealList style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.2rem" }}>
            {SKILLS.map(({ label, icon, tags }, i) => (
              <motion.div key={i} variants={slideUp(i * 0.06)}
                whileHover={{ y: -3 }} className="card-glass"
                style={{ borderRadius: 16, padding: "1.6rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
                  <span style={{ fontSize: "1.1rem" }}>{icon}</span>
                  <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#a5b4fc", textTransform: "uppercase", letterSpacing: "1.5px" }}>{label}</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {tags.map(t => (
                    <motion.span key={t} whileHover={{ scale: 1.08, background: "rgba(99,102,241,0.2)" }}
                      className="tag" style={{ cursor: "default" }}>{t}</motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </RevealList>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education" style={{ padding: "8rem 2rem", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: "0.72rem", color: "#6366f1", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.8rem" }}>04 — Education</p>
            <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, letterSpacing: "-2px", marginBottom: "4rem" }}>
              The <span className="gradient-text">foundation.</span>
            </h2>
          </Reveal>

          <RevealList style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(380px,1fr))", gap: "1.2rem" }}>
            {[
              { deg: "M.S. Applied Machine Intelligence", school: "Northeastern University", period: "Jan 2025 — Mar 2026 · Boston, MA", gpa: "4.00 / 4.00", color: "#818cf8", info: "Application of AI, Data Management & Big Data, Enterprise Architecture. Capstone: LLM-powered anomaly detection on HPC via Sakana AI Scientist." },
              { deg: "B.Tech Electrical & Electronics", school: "SRM University", period: "Jul 2014 — May 2018 · Chennai, India", color: "#34d399", info: "Linear Algebra, Data Structures, Digital Electronics, Microcontrollers, Machine Learning. Foundation for a career in industrial automation and applied AI." },
            ].map(({ deg, school, period, gpa, color, info }, i) => (
              <motion.div key={i} variants={slideUp(i * 0.1)}
                whileHover={{ y: -4, boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${color}12` }}
                className="card-glass" style={{ borderRadius: 16, padding: "2.2rem", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${color}, transparent)` }} />
                {gpa && (
                  <span style={{ display: "inline-block", fontSize: "0.6rem", fontWeight: 700,
                    padding: "0.2rem 0.6rem", borderRadius: 999,
                    background: `${color}18`, color, border: `1px solid ${color}35`,
                    letterSpacing: "1px", marginBottom: "1rem" }}>GPA {gpa}</span>
                )}
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.4px", marginBottom: "0.3rem" }}>{deg}</h3>
                <p style={{ fontSize: "0.85rem", fontWeight: 600, color, marginBottom: "0.3rem" }}>{school}</p>
                <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)", marginBottom: "1rem" }}>{period}</p>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.75 }}>{info}</p>
              </motion.div>
            ))}
          </RevealList>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "10rem 2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div className="orb" style={{ width: 700, height: 700, background: "rgba(99,102,241,0.1)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", animationDelay: "0s" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />

        <Reveal>
          <p style={{ fontSize: "0.72rem", color: "#6366f1", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "1.5rem", position: "relative" }}>05 — Contact</p>
          <h2 style={{ fontSize: "clamp(2.5rem,7vw,5rem)", fontWeight: 800, letterSpacing: "-3px",
            lineHeight: 1.05, maxWidth: 700, margin: "0 auto 1.5rem", position: "relative" }}>
            <span className="gradient-text">Let's build</span>
            <br />what's next.
          </h2>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.35)", maxWidth: 460, margin: "0 auto 3rem", lineHeight: 1.7, position: "relative" }}>
            Open to AI/ML Engineering, Industrial AI, and Energy Systems roles.
          </p>

          <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
            <motion.a whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(99,102,241,0.5)" }} whileTap={{ scale: 0.97 }}
              href="mailto:aloksharma2805@gmail.com"
              style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff",
                padding: "0.9rem 2rem", borderRadius: 999, fontSize: "0.9rem",
                fontWeight: 600, textDecoration: "none", boxShadow: "0 0 20px rgba(99,102,241,0.3)" }}>
              aloksharma2805@gmail.com
            </motion.a>
            {[
              { label: "LinkedIn", href: "https://linkedin.com/in/aloksharma28" },
              { label: "GitHub", href: "https://github.com/aloksharma3" },
              { label: "857-763-6507", href: "tel:+18577636507" },
            ].map(({ label, href }) => (
              <motion.a key={label} whileHover={{ scale: 1.05, borderColor: "rgba(99,102,241,0.5)", color: "#a5b4fc" }} whileTap={{ scale: 0.97 }}
                href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                style={{ background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.6)",
                  padding: "0.9rem 1.6rem", borderRadius: 999, fontSize: "0.9rem",
                  fontWeight: 500, textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.08)", transition: "all 0.2s" }}>
                {label}
              </motion.a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <div style={{ padding: "1.5rem 2.5rem", borderTop: "1px solid rgba(255,255,255,0.04)",
        display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.2)" }}>© 2026 Alok Sharma</span>
        <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.2)" }}>Boston, MA</span>
      </div>

    </div>
  );
}
