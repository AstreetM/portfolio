import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";

export default function PipelineDetail({ stage }) {
  return (
    <Box>
      <Typography
        variant="body2"
        sx={{
          color: "text.secondary",
          lineHeight: 1.65,
          mb: 1.5,
        }}
      >
        {stage.description}
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
        {stage.tools.map((tool) => (
          <Chip
            key={tool}
            label={tool}
            size="small"
            variant="outlined"
            sx={{
              backgroundColor: "#fff",
              color: "text.primary",
              fontSize: "11px",
              height: 28,
              "&:hover": {
                borderColor: "primary.main",
                color: "primary.main",
                backgroundColor: "rgba(88,102,67,0.04)",
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}