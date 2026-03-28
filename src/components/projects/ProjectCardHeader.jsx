import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { GithubIcon } from "../ui/Icons";

export default function ProjectCardHeader({ project, index }) {
  return (
    <Box sx={{ px: 4, pt: 4, pb: 0 }}>
      {/* Top row: number + title + github */}
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 2,
          mb: 2.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
          {/* Ghost number */}
          <Typography
            sx={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 800,
              fontSize: "3rem",
              lineHeight: 0.85,
              color: "rgba(88,102,67,0.08)",
              userSelect: "none",
              flexShrink: 0,
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </Typography>

          <Box>
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: "1.15rem", md: "1.4rem" },
                color: "text.primary",
                mb: 0.5,
              }}
            >
              {project.title}
            </Typography>
            <Typography
              variant="subtitle2"
              sx={{
                color: "primary.main",
                fontSize: "12px",
                textTransform: "none",
                letterSpacing: "0.02em",
              }}
            >
              {project.subtitle}
            </Typography>
          </Box>
        </Box>

        {/* GitHub link */}
        <Tooltip title="Voir sur GitHub">
          <IconButton
            component="a"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Voir sur GitHub"
            sx={{
              width: 40,
              height: 40,
              borderRadius: "10px",
              border: "1px solid",
              borderColor: "divider",
              color: "text.disabled",
              flexShrink: 0,
              "&:hover": {
                color: "primary.main",
                borderColor: "primary.main",
                backgroundColor: "rgba(88,102,67,0.06)",
              },
            }}
          >
            <GithubIcon size={18} />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Description */}
      <Typography
        variant="body1"
        sx={{
          fontSize: { xs: "0.88rem", md: "0.95rem" },
          color: "text.secondary",
          lineHeight: 1.7,
          mb: 3,
          maxWidth: "640px",
        }}
      >
        {project.shortDescription}
      </Typography>
    </Box>
  );
}