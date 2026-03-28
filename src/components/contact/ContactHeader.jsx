import { motion } from "framer-motion";

export default function ContactHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      style={{ marginBottom: "48px" }}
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
          Contact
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
        Travaillons <span style={{ color: "#586643" }}>ensemble</span>
      </h2>
      <p style={{ fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, maxWidth: "500px" }}>
        Activement à la recherche d'une opportunité en Data Engineering ou Data Analytics. Contactez-moi — je réponds sous 24h.
      </p>
    </motion.div>
  );
}
