import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import CategoryHeader from "./CategoryHeader";
import { certifications } from "../../data/timeline";

export default function CertificationSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
    >
      <CategoryHeader icon={Award} title="Certifications" count={`${certifications.length}`} />
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {certifications.map((cert) => (
          <a
            key={cert.title}
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              padding: "20px 24px",
              borderRadius: "14px",
              border: "1px solid #E5E7EB",
              backgroundColor: "#FAFAFA",
              textDecoration: "none",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#fff";
              e.currentTarget.style.borderColor = "rgba(88,102,67,0.25)";
              e.currentTarget.style.boxShadow = "0 4px 16px rgba(88,102,67,0.06)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#FAFAFA";
              e.currentTarget.style.borderColor = "#E5E7EB";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  backgroundColor: "#f4f6f0",
                  border: "1px solid #cdd7bc",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#586643",
                  flexShrink: 0,
                }}
              >
                <Award size={20} />
              </div>
              <div>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "#1A1A1A", lineHeight: 1.3 }}>
                  {cert.title}
                </p>
                <p style={{ fontSize: "0.8rem", color: "#9CA3AF", marginTop: "2px" }}>
                  {cert.issuer} · {cert.date}
                </p>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 14px",
                borderRadius: "8px",
                backgroundColor: "#f4f6f0",
                border: "1px solid #cdd7bc",
                color: "#586643",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                fontWeight: 500,
                flexShrink: 0,
              }}
            >
              Vérifier <ExternalLink size={12} />
            </div>
          </a>
        ))}
      </div>
    </motion.div>
  );
}
