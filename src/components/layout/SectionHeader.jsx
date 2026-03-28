import { motion } from "framer-motion";

export default function SectionHeader({
  label,
  title,
  description,
  dark = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      style={{ marginBottom: "48px" }}
    >
      {label && (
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
            {label}
          </span>
        </div>
      )}
      <h2
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
          color: dark ? "#fff" : "#1A1A1A",
          lineHeight: 1.15,
          letterSpacing: "-0.02em",
          marginBottom: description ? "12px" : "0",
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          style={{
            fontSize: "1rem",
            maxWidth: "550px",
            color: dark ? "#9CA3AF" : "#6B7280",
            lineHeight: 1.7,
          }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
