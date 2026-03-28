import { useParams, Link, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Database,
  AlertTriangle,
  Lightbulb,
  ChevronRight,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  GitBranch,
} from "lucide-react";
import { GithubIcon } from "../components/ui/Icons";
import { projects } from "../data/projects";

function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ icon: Icon, label, color = "#586643" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
      <div
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "8px",
          backgroundColor: `${color}12`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: color,
          flexShrink: 0,
        }}
      >
        <Icon size={18} />
      </div>
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "11px",
          fontWeight: 600,
          color: color,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const [openDecision, setOpenDecision] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) return <Navigate to="/" replace />;

  return (
    <article
      style={{ paddingTop: "72px" }}
      itemScope
      itemType="https://schema.org/CreativeWork"
    >
      {/* ═══════════════════════════════════════════
          HERO HEADER
          ═══════════════════════════════════════════ */}
      <section
        style={{
          backgroundColor: "#0F1410",
          color: "#fff",
          padding: "64px 0 72px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Grid bg */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(88,102,67,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(88,102,67,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Color orb */}
        <div
          style={{
            position: "absolute",
            top: "-50px",
            right: "-100px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            backgroundColor: `${project.color}08`,
            filter: "blur(80px)",
          }}
        />

        <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 32px", position: "relative" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Back link */}
            <Link
              to="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                color: "#9CA3AF",
                fontSize: "13px",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 500,
                textDecoration: "none",
                marginBottom: "32px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "#9CA3AF"; }}
            >
              <ArrowLeft size={14} />
              Retour au portfolio
            </Link>

            {/* Case study label */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "4px 12px",
                borderRadius: "6px",
                backgroundColor: `${project.color}20`,
                marginBottom: "16px",
              }}
            >
              <Layers size={12} style={{ color: project.color }} />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: project.color,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                Case Study
              </span>
            </div>

            {/* Title */}
            <h1
              itemProp="name"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 5vw, 3rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                marginBottom: "8px",
              }}
            >
              {project.title}
            </h1>

            <p
              itemProp="description"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "14px",
                color: "#9CA3AF",
                maxWidth: "600px",
                marginBottom: "32px",
              }}
            >
              {project.subtitle}
            </p>

            {/* Metrics */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4"
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                border: "1px solid #2D332D",
                marginBottom: "28px",
              }}
            >
              {project.metrics.map((m, i) => (
                <div
                  key={m.label}
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    backgroundColor: "#1A1F1A",
                    borderRight: i < project.metrics.length - 1 ? "1px solid #2D332D" : "none",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 700,
                      fontSize: "1.6rem",
                      color: project.color,
                      lineHeight: 1,
                      marginBottom: "4px",
                    }}
                  >
                    {m.value}
                  </p>
                  <p
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "10px",
                      color: "#6B7280",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* GitHub CTA */}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 24px",
                backgroundColor: "#fff",
                color: "#1A1A1A",
                borderRadius: "10px",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 600,
                fontSize: "13px",
                textDecoration: "none",
                transition: "all 0.3s",
              }}
              className="hover:shadow-lg"
            >
              <GithubIcon size={16} />
              Code source
              <ArrowUpRight size={14} style={{ color: "#9CA3AF" }} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MAIN CONTENT
          ═══════════════════════════════════════════ */}
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "64px 32px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "64px" }}>

          {/* ── Problématique ── */}
          <FadeIn>
            <SectionLabel icon={AlertTriangle} label="Problématique" color="#DC2626" />
            <div
              style={{
                padding: "24px 28px",
                borderRadius: "14px",
                borderLeft: "3px solid #DC2626",
                backgroundColor: "#FEF2F2",
              }}
            >
              <p style={{ fontSize: "1.05rem", color: "#374151", lineHeight: 1.75 }}>
                {project.problemStatement}
              </p>
            </div>
          </FadeIn>

          {/* ── Solution ── */}
          <FadeIn>
            <SectionLabel icon={Lightbulb} label="Solution" color="#586643" />
            <div
              style={{
                padding: "24px 28px",
                borderRadius: "14px",
                borderLeft: "3px solid #586643",
                backgroundColor: "#f4f6f0",
              }}
            >
              <p style={{ fontSize: "1.05rem", color: "#374151", lineHeight: 1.75 }}>
                {project.solution}
              </p>
            </div>
          </FadeIn>

          {/* ── Impact ── */}
          <FadeIn>
            <SectionLabel icon={CheckCircle2} label="Impact & Résultats" />
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {project.impact.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "16px 20px",
                    borderRadius: "12px",
                    border: "1px solid #E5E7EB",
                    backgroundColor: "#fff",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(88,102,67,0.25)";
                    e.currentTarget.style.backgroundColor = "#f4f6f0";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E5E7EB";
                    e.currentTarget.style.backgroundColor = "#fff";
                  }}
                >
                  <CheckCircle2 size={16} style={{ color: "#586643", flexShrink: 0, marginTop: "2px" }} />
                  <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.6 }}>{item}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* ── Data source ── */}
          <FadeIn>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "20px 24px",
                borderRadius: "12px",
                border: "1px solid #E5E7EB",
                backgroundColor: "#fff",
              }}
            >
              <Database size={20} style={{ color: "#586643", flexShrink: 0 }} />
              <div>
                <p
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    color: "#586643",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: "2px",
                  }}
                >
                  Source des données
                </p>
                <p style={{ fontSize: "0.9rem", color: "#6B7280" }}>
                  {project.dataSource}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* ── Pipeline ETL ── */}
          <FadeIn>
            <SectionLabel icon={GitBranch} label="Pipeline ETL" />
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {project.steps.map((step, i) => {
                const isLast = i === project.steps.length - 1;
                return (
                  <div key={step.name} style={{ display: "flex", gap: "16px" }}>
                    {/* Left: number + connector */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "10px",
                          backgroundColor: "#586643",
                          color: "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "'Outfit', sans-serif",
                          fontWeight: 700,
                          fontSize: "13px",
                          flexShrink: 0,
                        }}
                      >
                        {i + 1}
                      </div>
                      {!isLast && (
                        <div style={{ width: "2px", flex: 1, backgroundColor: "#cdd7bc", minHeight: "16px" }} />
                      )}
                    </div>

                    {/* Right: content */}
                    <div
                      style={{
                        flex: 1,
                        padding: "16px 20px",
                        borderRadius: "12px",
                        border: "1px solid #E5E7EB",
                        backgroundColor: "#fff",
                        marginBottom: isLast ? 0 : "12px",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "rgba(88,102,67,0.2)";
                        e.currentTarget.style.boxShadow = "0 2px 12px rgba(88,102,67,0.04)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "#E5E7EB";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      <h3
                        style={{
                          fontFamily: "'Outfit', sans-serif",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          color: "#1A1A1A",
                          marginBottom: "4px",
                        }}
                      >
                        {step.name}
                      </h3>
                      <p style={{ fontSize: "0.85rem", color: "#6B7280", lineHeight: 1.7 }}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>

          {/* ── Architecture ── */}
          <FadeIn>
            <SectionLabel icon={Layers} label="Architecture" />
            <div
              style={{
                backgroundColor: "#0F1410",
                borderRadius: "14px",
                padding: "28px 32px",
                overflow: "auto",
                border: "1px solid #2D332D",
              }}
            >
              <pre
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12px",
                  lineHeight: 1.8,
                  color: "#86efac",
                  whiteSpace: "pre",
                  margin: 0,
                }}
              >
                {project.architectureDiagram}
              </pre>
            </div>
          </FadeIn>

          {/* ── Décisions de conception ── */}
          <FadeIn>
            <SectionLabel icon={Lightbulb} label="Décisions de conception" />
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {project.designDecisions.map((dd, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: "12px",
                    border: "1px solid #E5E7EB",
                    backgroundColor: "#fff",
                    overflow: "hidden",
                    transition: "border-color 0.2s",
                    borderColor: openDecision === i ? "rgba(88,102,67,0.3)" : "#E5E7EB",
                  }}
                >
                  <button
                    onClick={() => setOpenDecision(openDecision === i ? null : i)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "16px 20px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "background-color 0.2s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#FAFAFA"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
                  >
                    <ChevronRight
                      size={14}
                      style={{
                        color: "#586643",
                        flexShrink: 0,
                        transform: openDecision === i ? "rotate(90deg)" : "rotate(0deg)",
                        transition: "transform 0.25s",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        color: "#1A1A1A",
                      }}
                    >
                      {dd.question}
                    </span>
                  </button>

                  {openDecision === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      transition={{ duration: 0.25 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{ padding: "0 20px 16px 46px" }}>
                        <p style={{ fontSize: "0.85rem", color: "#6B7280", lineHeight: 1.75 }}>
                          {dd.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </FadeIn>

          {/* ── Insights ── */}
          <FadeIn>
            <SectionLabel icon={Lightbulb} label="Insights & Décisions Data" color="#D97706" />
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {project.insights.map((insight, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "16px 20px",
                    borderRadius: "12px",
                    borderLeft: "3px solid #F59E0B",
                    backgroundColor: "#FFFBEB",
                  }}
                >
                  <Lightbulb size={14} style={{ color: "#D97706", flexShrink: 0, marginTop: "3px" }} />
                  <p style={{ fontSize: "0.85rem", color: "#374151", lineHeight: 1.65 }}>{insight}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* ── Stack technique ── */}
          <FadeIn>
            <h3
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: "1.1rem",
                color: "#1A1A1A",
                marginBottom: "16px",
              }}
            >
              Stack technique
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    padding: "6px 14px",
                    fontSize: "12px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 500,
                    backgroundColor: "#f4f6f0",
                    color: "#586643",
                    borderRadius: "8px",
                    border: "1px solid #cdd7bc",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </FadeIn>

          {/* ── Bottom CTA ── */}
          <FadeIn>
            <div
              className="flex flex-col sm:flex-row items-center justify-between gap-6"
              style={{
                padding: "28px 32px",
                borderRadius: "16px",
                backgroundColor: "#0F1410",
                border: "1px solid #2D332D",
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.15rem",
                    color: "#fff",
                    marginBottom: "4px",
                  }}
                >
                  Voir le code complet
                </h3>
                <p style={{ fontSize: "0.85rem", color: "#6B7280" }}>
                  Pipeline ETL, tests, DAGs Airflow — tout est open source.
                </p>
              </div>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 24px",
                  backgroundColor: "#fff",
                  color: "#1A1A1A",
                  borderRadius: "10px",
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 600,
                  fontSize: "13px",
                  textDecoration: "none",
                  transition: "all 0.3s",
                  flexShrink: 0,
                }}
                className="hover:shadow-lg"
              >
                <GithubIcon size={16} />
                GitHub
                <ArrowUpRight size={14} style={{ color: "#9CA3AF" }} />
              </a>
            </div>
          </FadeIn>

          {/* ── Back link ── */}
          <div style={{ textAlign: "center", paddingTop: "16px" }}>
            <Link
              to="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 600,
                fontSize: "13px",
                color: "#586643",
                textDecoration: "none",
                transition: "gap 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.gap = "12px"; }}
              onMouseLeave={(e) => { e.currentTarget.style.gap = "8px"; }}
            >
              <ArrowLeft size={14} />
              Retour au portfolio
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
