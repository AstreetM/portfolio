import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { accentBg, accent, accentBorder } from "../../theme/muiTheme";

export default function ProjectTags({ project }) {
  return (
    <Box
      sx={{
        px: 4,
        pb: 3.5,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      {/* Tags */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
        {project.tags.map((tag) => (
          <Chip
            key={tag}
            label={tag}
            size="small"
            sx={{
              height: 26,
              borderRadius: "6px",
              "&:hover": {
                backgroundColor: accent,
                color: "#fff",
                borderColor: accent,
              },
            }}
          />
        ))}
      </Box>

      {/* CTA */}
      <Button
        component={Link}
        to={`/project/${project.id}`}
        variant="outlined"
        endIcon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
        sx={{
          fontSize: "13px",
          px: 2.5,
          py: 1.2,
          borderRadius: "10px",
          borderColor: accentBorder,
          backgroundColor: accentBg,
          color: accent,
          whiteSpace: "nowrap",
          "&:hover": {
            backgroundColor: accent,
            color: "#fff",
            borderColor: accent,
          },
        }}
      >
        Voir la case study
      </Button>
    </Box>
  );
}