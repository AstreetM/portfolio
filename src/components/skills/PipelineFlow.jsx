import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import useIsMobile from "../../hooks/useIsMobile";
import { pipelineStages } from "../../data/skills";
import { Database, BarChart3, Server, Settings, Workflow } from "lucide-react";
import PipelineStage from "./PipelineStage";

// Map icon strings from data to actual components
const iconMap = {
  Database,
  Workflow,
  Server,
  Settings,
  BarChart3,
};

export default function PipelineFlow() {
  const [openStage, setOpenStage] = useState(null);
  const isMobile = useIsMobile();

  return (
    <Box sx={{ mb: 7 }}>
      {/* Mobile hint */}
      {isMobile && (
        <Typography
          variant="overline"
          sx={{
            display: "block",
            color: "text.disabled",
            mb: 1,
            textAlign: "right",
            fontSize: "10px",
          }}
        >
          Tap pour détails
        </Typography>
      )}

      {/* Pipeline stages */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {pipelineStages.map((stage, i) => (
          <PipelineStage
            key={stage.stage}
            stage={{ ...stage, iconComponent: iconMap[stage.icon] }}
            index={i}
            isOpen={openStage === i}
            onToggle={() => setOpenStage(openStage === i ? null : i)}
            isMobile={isMobile}
            isLast={i === pipelineStages.length - 1}
          />
        ))}
      </Box>
    </Box>
  );
}