import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import CategoryHeader from "./CategoryHeader";
import AccordionCard from "./AccordionCard";

const diplomes = [
  {
    title: "Business Intelligence & Data Analytics",
    organization: "Technifutur & Cefora",
    location: "Seraing (Liège)",
    period: "Jan 2026 — Juin 2026",
    current: true,
    description: "Formation intensive en BI : modélisation dimensionnelle (étoile/flocon, SCD Type 2), pipelines ETL avec Python et SSIS, orchestration de workflows, et dashboards Power BI orientés KPIs métier.",
    tags: ["Power BI", "ETL", "SSIS", "Data Modeling"],
  },
  {
    title: "Bachelier E-Business, Digital Business, ERP & CRM",
    organization: "Haute École de la Province de Liège",
    location: "Jemeppe-sur-Meuse",
    period: "Sept 2018 — Jan 2023",
    current: false,
    description: "Formation complète en gestion digitale : ERP & CRM, statistiques et suivi de KPI, modélisation BPMN, méthodologies Agile (Scrum) et Waterfall.",
    tags: ["ERP", "CRM", "Agile", "Statistics"],
  },
];

export default function DiplomaSection() {
  const [openDip, setOpenDip] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
    >
      <CategoryHeader icon={GraduationCap} title="Diplômes & Formations" count={`${diplomes.length}`} hint="Tap pour détails" />
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {diplomes.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <AccordionCard
              item={item}
              icon={GraduationCap}
              isOpen={openDip === i}
              onToggle={() => setOpenDip(openDip === i ? null : i)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
