import { useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { Target, Zap, GraduationCap, Briefcase } from "lucide-react";
import HighlightCard from "./HighlightCard";
import useIsMobile from "../../hooks/useIsMobile";

const highlights = [
  { icon: Target, title: "Orienté Business", description: "Chaque pipeline, chaque modèle de données répond à une question métier concrète. Pas de technique pour la technique.", keyword: "Business-driven" },
  { icon: Zap, title: "Production-Ready", description: "34 tests unitaires, quarantaine automatique, orchestration Airflow. Mes projets sont prêts pour la prod.", keyword: "Fiable" },
  { icon: GraduationCap, title: "En formation continue", description: "Bachelier E-Business → Formation BI (Technifutur). ETL, SSIS, Power BI — la montée en compétence ne s'arrête pas.", keyword: "Évolutif" },
  { icon: Briefcase, title: "Terrain + Projets", description: "Stage, intérim, bénévolat + 2 projets Data Engineering complets sur GitHub avec code source ouvert.", keyword: "Concret" },
];

export default function HighlightsGrid() {
  const [openCard, setOpenCard] = useState(null);
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}>
        {highlights.map((item, i) => (
          <HighlightCard
            key={item.title}
            item={item}
            index={i}
            isOpen={openCard === i}
            onToggle={() => setOpenCard(openCard === i ? null : i)}
            isMobile
          />
        ))}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "20px",
        overflow: "hidden",
        mb: 2,
      }}
    >
      <Grid container>
        {highlights.map((item, i) => (
          <Grid item xs={6} key={item.title}>
            <HighlightCard item={item} index={i} isMobile={false} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}