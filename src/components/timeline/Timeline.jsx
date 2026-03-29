import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import useIsMobile from "../../hooks/useIsMobile";
import TimelineCard from "./Timelinecard";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

const categories = [
  { key: "education", label: "Formations", icon: SchoolOutlinedIcon, count: 2 },
  { key: "experience", label: "Expériences", icon: WorkOutlineIcon, count: 3 },
  { key: "certifications", label: "Certifications", icon: VerifiedOutlinedIcon, count: 1 },
];

const timelineData = {
  education: [
    {
      title: "Business Intelligence & Data Analytics",
      institution: "Technifutur & Cefora",
      period: "Jan 2026 — Juin 2026",
      location: "Seraing (Liège)",
      current: true,
      description: "Formation intensive en BI : modélisation dimensionnelle (étoile/flocon, SCD Type 2), pipelines ETL avec Python et SSIS, orchestration de workflows, et dashboards Power BI orientés KPIs métier.",
      tags: ["Power BI", "ETL", "SSIS", "Data Modeling"],
    },
    {
      title: "Bachelier E-Business, Digital Business, ERP & CRM",
      institution: "Haute École de la Province de Liège",
      period: "Sept 2018 — Jan 2023",
      location: "Jemeppe-sur-Meuse",
      current: false,
      description: "Formation complète en gestion digitale : ERP & CRM, statistiques et suivi de KPI, modélisation BPMN, méthodologies Agile (Scrum) et Waterfall.",
      tags: ["ERP", "CRM", "Agile", "Statistics"],
    },
  ],
  experience: [
    {
      title: "Webmaster & Support Technique",
      institution: "DA Travaux",
      period: "Juil 2024 — Sept 2024",
      location: "Jambes, Namur",
      current: false,
      description: "Gestion de contenu CMS, optimisation SEO, tests cross-browser et mobile. Rédaction de documentation technique pour l'équipe.",
      tags: ["CMS", "SEO", "Documentation"],
    },
    {
      title: "Gestionnaire Web & Réseaux Sociaux",
      institution: "City Store",
      period: "Oct 2023 — Nov 2023",
      location: "Dison, Liège",
      current: false,
      description: "Gestion et contrôle qualité des données CRM, administration web et SEO, création de contenus digitaux, suivi et reporting des KPIs campagnes.",
      tags: ["CRM", "KPI", "Data Quality"],
    },
    {
      title: "Assistant Marketing & Commercial",
      institution: "Foodalix",
      period: "Sept 2022 — Jan 2023",
      location: "Bruxelles",
      current: false,
      description: "Benchmarking et analyse concurrentielle, suivi des KPIs et reporting, segmentation et gestion des bases de données clients.",
      tags: ["Analytics", "KPI", "Segmentation"],
    },
  ],
  certifications: [
    {
      title: "Google Analytics Individual Qualification",
      institution: "Google",
      period: "Juillet 2022",
      location: "",
      current: false,
      description: "Certification officielle Google couvrant la collecte de données, le traitement, la configuration et le reporting dans Google Analytics.",
      tags: ["Google Analytics"],
      link: "https://skillshop.exceedlms.com/student/award/sN2UtF5AxGJcrrBfRHURWMaN",
    },
  ],
};

export default function Timeline() {
  const [activeTab, setActiveTab] = useState("education");
  const isMobile = useIsMobile();
  const items = timelineData[activeTab];

  return (
    <Box
      component="section"
      id="timeline"
      sx={{ py: { xs: 8, md: 10 }, backgroundColor: "#FAFAFA" }}
    >
      <Container maxWidth="lg">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ mb: 5, maxWidth: "600px" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Box sx={{ width: 32, height: "1px", backgroundColor: "primary.main" }} />
              <Typography variant="subtitle2" color="primary">
                Parcours
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{ fontSize: { xs: "1.5rem", sm: "1.8rem", md: "2.2rem" }, mb: 2 }}
            >
              Formations, expériences{" "}
              <Box component="span" sx={{ color: "primary.main" }}>
                & certifications
              </Box>
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: "text.secondary", fontSize: { xs: "0.88rem", md: "0.95rem" } }}
            >
              Trois catégories claires pour comprendre mon parcours en un coup d'œil.
            </Typography>
          </Box>
        </motion.div>

        {/* ── Pill tabs — scrollable on mobile ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <Box
            sx={{
              display: "flex",
              mb: 4,
              overflowX: "auto",
              "&::-webkit-scrollbar": { display: "none" },
              scrollbarWidth: "none",
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.5,
                p: 0.5,
                borderRadius: "999px",
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "#FAFAFA",
                flexShrink: 0,
              }}
            >
              {categories.map((cat) => {
                const isActive = activeTab === cat.key;
                const CatIcon = cat.icon;
                return (
                  <Box
                    key={cat.key}
                    component="button"
                    onClick={() => setActiveTab(cat.key)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                      px: 2,
                      py: 0.9,
                      borderRadius: "999px",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "13px",
                      fontWeight: isActive ? 600 : 450,
                      backgroundColor: isActive ? accent : "transparent",
                      color: isActive ? "#fff" : "text.secondary",
                      transition: "all 0.25s ease",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                      "&:hover": {
                        backgroundColor: isActive ? accent : "rgba(88,102,67,0.06)",
                        color: isActive ? "#fff" : accent,
                      },
                    }}
                  >
                    <CatIcon sx={{ fontSize: 15 }} />
                    {cat.label}
                    <Chip
                      label={cat.count}
                      size="small"
                      sx={{
                        height: 18,
                        minWidth: 18,
                        fontSize: "10px",
                        fontWeight: 600,
                        backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "#E5E7EB",
                        color: isActive ? "#fff" : "text.secondary",
                        ml: 0.3,
                        "& .MuiChip-label": { px: 0.5 },
                      }}
                    />
                  </Box>
                );
              })}
            </Box>
          </Box>
        </motion.div>

        {/* ── Cards ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {items.map((item, i) => (
                <TimelineCard key={item.title} item={item} index={i} />
              ))}
            </Box>
          </motion.div>
        </AnimatePresence>
      </Container>
    </Box>
  );
}