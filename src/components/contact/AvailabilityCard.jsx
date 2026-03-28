import { motion } from "framer-motion";
import { MapPin, FileDown } from "lucide-react";
import { personal } from "../../data/personal";

const roles = ["Data Engineer", "Data Analyst", "BI Developer", "ETL Developer"];

export default function AvailabilityCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15, duration: 0.5 }}
      className="md:col-span-2"
    >
      <div
        style={{
          borderRadius: "16px",
          border: "1px solid #E5E7EB",
          overflow: "hidden",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div style={{ padding: "24px", backgroundColor: "#fff", borderBottom: "1px solid #E5E7EB" }}>
          <div className="flex items-center gap-3" style={{ marginBottom: "16px" }}>
            <div
              style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#586643" }}
              className="animate-pulse"
            />
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "14px", color: "#586643" }}>
              Disponible maintenant
            </span>
          </div>
          <h3
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: "1.3rem",
              color: "#1A1A1A",
              lineHeight: 1.3,
              marginBottom: "8px",
            }}
          >
            Prêt à rejoindre votre équipe data
          </h3>
          <p style={{ fontSize: "0.85rem", color: "#6B7280", lineHeight: 1.7 }}>
            Mon approche allie rigueur technique et compréhension des enjeux métier.
          </p>
        </div>

        {/* Roles */}
        <div style={{ padding: "24px", backgroundColor: "#FAFAFA", flex: 1 }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: "#586643",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "14px",
            }}
          >
            Postes recherchés
          </p>

          {roles.map((role) => (
            <div
              key={role}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 0",
                borderBottom: "1px solid #E5E7EB",
              }}
            >
              <div
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "2px",
                  backgroundColor: "#586643",
                  flexShrink: 0,
                }}
              />
              <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: "14px", color: "#374151" }}>
                {role}
              </span>
            </div>
          ))}

          {/* Location */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "20px",
              padding: "12px 16px",
              borderRadius: "10px",
              backgroundColor: "#fff",
              border: "1px solid #E5E7EB",
            }}
          >
            <MapPin size={14} style={{ color: "#586643", flexShrink: 0 }} />
            <div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: "13px", color: "#1A1A1A" }}>
                Belgique — Permis B + véhiculé
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#9CA3AF", marginTop: "2px" }}>
                Mobilité Liège · Namur · Bruxelles
              </p>
            </div>
          </div>
        </div>

        {/* CTA footer */}
        <div style={{ padding: "16px 24px", backgroundColor: "#fff", borderTop: "1px solid #E5E7EB" }}>
          <a
            href={personal.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #cdd7bc",
              backgroundColor: "#f4f6f0",
              color: "#586643",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600,
              fontSize: "13px",
              textDecoration: "none",
              transition: "all 0.3s",
              width: "100%",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#586643";
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.borderColor = "#586643";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#f4f6f0";
              e.currentTarget.style.color = "#586643";
              e.currentTarget.style.borderColor = "#cdd7bc";
            }}
          >
            <FileDown size={14} />
            Télécharger mon CV complet
          </a>
        </div>
      </div>
    </motion.div>
  );
}
