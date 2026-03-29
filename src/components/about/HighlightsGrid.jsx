import { useState } from "react";
import Box from "@mui/material/Box";
import useIsMobile from "../../hooks/useIsMobile";
import HighlightCard from "./HighlightCard";
import { Target, Zap, GraduationCap, Briefcase } from "lucide-react";

const highlights = [
  { icon: Target, title: "Orienté Business", description: "Chaque pipeline, chaque modèle de données répond à une question métier concrète. Pas de technique pour la technique.", keyword: "Business-driven" },
  { icon: Zap, title: "Production-Ready", description: "34 tests, quarantaine automatique, orchestration Airflow. Prêt pour la prod.", keyword: "Fiable" },
  { icon: GraduationCap, title: "Formation continue", description: "Bachelier E-Business → Formation BI (Technifutur). ETL, SSIS, Power BI.", keyword: "Évolutif" },
  { icon: Briefcase, title: "Terrain + Projets", description: "Stage, intérim, bénévolat + 2 projets Data Engineering complets sur GitHub.", keyword: "Concret", cta: true },
];

export default function HighlightsGrid() {
  const [openCard, setOpenCard] = useState(null);
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 3 }}>
        {highlights.map((item, i) => (
          <HighlightCard
            key={item.title}
            item={item}
            index={i}
            isOpen={openCard === i}
            onToggle={() => setOpenCard(openCard === i ? null : i)}
            variant="accordion"
          />
        ))}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "1.1fr 1fr",
        gridTemplateRows: "auto auto auto",
        gap: 2,
        mb: 3,
      }}
    >
      {/* 01 — Featured tall card (spans 2 rows) */}
      <Box sx={{ gridRow: "1 / 3" }}>
        <HighlightCard item={highlights[0]} index={0} variant="featured" />
      </Box>

      {/* 02 — Top right */}
      <Box>
        <HighlightCard item={highlights[1]} index={1} variant="compact" />
      </Box>

      {/* 03 — Bottom right */}
      <Box>
        <HighlightCard item={highlights[2]} index={2} variant="compact" />
      </Box>

      {/* 04 — Full width bottom */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <HighlightCard item={highlights[3]} index={3} variant="wide" />
      </Box>
    </Box>
  );
}