import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import CategoryHeader from "./CategoryHeader";
import AccordionCard from "./AccordionCard";

const experiences = [
  {
    title: "Webmaster & Support Technique",
    organization: "DA Travaux",
    location: "Jambes, Namur",
    period: "Juil 2024 — Sept 2024",
    description: "Gestion de contenu CMS, optimisation SEO, tests cross-browser et mobile. Rédaction de documentation technique pour l'équipe.",
    tags: ["CMS", "SEO", "Documentation"],
  },
  {
    title: "Gestionnaire Web & Réseaux Sociaux",
    organization: "City Store",
    location: "Dison, Liège",
    period: "Oct 2023 — Nov 2023",
    description: "Gestion et contrôle qualité des données CRM, administration web et SEO, création de contenus digitaux, suivi et reporting des KPIs campagnes.",
    tags: ["CRM", "KPI", "Data Quality"],
  },
  {
    title: "Assistant Marketing & Commercial",
    organization: "Foodalix",
    location: "Bruxelles",
    period: "Sept 2022 — Jan 2023",
    description: "Benchmarking et analyse concurrentielle, suivi des KPIs et reporting, segmentation et gestion des bases de données clients.",
    tags: ["Analytics", "KPI", "Segmentation"],
  },
];

export default function ExperienceSection() {
  const [openExp, setOpenExp] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
    >
      <CategoryHeader icon={Briefcase} title="Expériences professionnelles" count={`${experiences.length}`} hint="Tap pour détails" />
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {experiences.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <AccordionCard
              item={item}
              icon={Briefcase}
              isOpen={openExp === i}
              onToggle={() => setOpenExp(openExp === i ? null : i)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
