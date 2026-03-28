import { motion } from "framer-motion";

export default function TimelineHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      style={{ marginBottom: "56px" }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
        <span style={{ width: "32px", height: "1px", backgroundColor: "#586643" }} />
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "12px",
            fontWeight: 500,
            color: "#586643",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Parcours
        </span>
      </div>

      <h2
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
          color: "#1A1A1A",
          lineHeight: 1.15,
          letterSpacing: "-0.02em",
          marginBottom: "12px",
        }}
      >
        Diplômes, Expériences <span style={{ color: "#586643" }}>&</span> Certifications
      </h2>
      <p style={{ fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, maxWidth: "550px" }}>
        Trois catégories claires pour comprendre mon parcours en un coup d'œil.
      </p>
    </motion.div>
  );
}
