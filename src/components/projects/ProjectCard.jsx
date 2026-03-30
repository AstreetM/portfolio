import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import { GithubIcon } from "../ui/Icons";
import useIsMobile from "../../hooks/useIsMobile";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

export default function ProjectCard({ project, index }) {
  const isMobile = useIsMobile();

  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: "16px",
        borderLeft: `3px solid ${project.color || accent}`,
        backgroundColor: "#fff",
        transition: "all 0.35s ease",
        overflow: "hidden",
        "&:hover": {
          boxShadow: "0 4px 24px rgba(88,102,67,0.07)",
          "& .project-arrow": { transform: "translateX(3px)" },
          "& .project-preview": { transform: "scale(1.02)" },
        },
      }}
    >
      {/* ── Dashboard preview image ── */}
      {project.previewImage && (
        <Box
          component={Link}
          to={`/project/${project.id}`}
          sx={{
            display: "block",
            overflow: "hidden",
            borderBottom: "1px solid",
            borderColor: "divider",
            cursor: "pointer",
            backgroundColor: "#F3F4F6",
          }}
        >
          <Box
            className="project-preview"
            component="img"
            src={project.previewImage}
            alt={`Dashboard ${project.title}`}
            sx={{
              width: "100%",
              height: { xs: "180px", sm: "240px", md: "280px" },
              objectFit: "cover",
              objectPosition: "top center",
              display: "block",
              transition: "transform 0.5s ease",
            }}
          />
        </Box>
      )}

      <CardContent sx={{ p: { xs: 2.5, md: 3.5 }, "&:last-child": { pb: { xs: 2.5, md: 3.5 } } }}>
        {/* ── Top row: number + title + github ── */}
        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 2, mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, flex: 1, minWidth: 0 }}>
            <Typography
              sx={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "2.5rem" },
                lineHeight: 0.9,
                color: "rgba(88,102,67,0.06)",
                userSelect: "none",
                flexShrink: 0,
              }}
            >
              {String(index + 1).padStart(2, "0")}
            </Typography>

            <Box>
              <Typography variant="h3" sx={{ fontSize: { xs: "1rem", md: "1.15rem" }, mb: 0.3 }}>
                {project.title}
              </Typography>
              <Typography
                variant="subtitle2"
                sx={{ color: "primary.main", fontSize: "11px", textTransform: "none", letterSpacing: "0.02em" }}
              >
                {project.subtitle}
              </Typography>
            </Box>
          </Box>

          <Tooltip title="Voir sur GitHub">
            <IconButton
              component="a"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              sx={{
                width: 34, height: 34, borderRadius: "8px",
                border: "1px solid", borderColor: "divider", color: "text.disabled", flexShrink: 0,
                "&:hover": { color: "primary.main", borderColor: "primary.main", backgroundColor: accentBg },
              }}
            >
              <GithubIcon size={15} />
            </IconButton>
          </Tooltip>
        </Box>

        {/* ── Description ── */}
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", lineHeight: 1.75, fontSize: "0.85rem", mb: 2.5, maxWidth: "640px" }}
        >
          {project.shortDescription}
        </Typography>

        {/* ── Inline metrics ── */}
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: { xs: 1, md: 0 }, mb: 2.5 }}>
          {project.metrics.map((metric, i) => (
            <Box
              key={metric.label}
              sx={{
                display: "flex", alignItems: "baseline", gap: 0.5,
                pr: { xs: 0, md: 2.5 }, mr: { xs: 0, md: 2.5 },
                borderRight: !isMobile && i < project.metrics.length - 1 ? "1px solid" : "none",
                borderColor: "divider",
              }}
            >
              <Typography sx={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "1.05rem", color: accent, lineHeight: 1 }}>
                {metric.value}
              </Typography>
              <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "text.disabled", textTransform: "lowercase" }}>
                {metric.label}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* ── Tags + CTAs row ── */}
        <Box
          sx={{
            display: "flex", flexWrap: "wrap", alignItems: "center",
            justifyContent: "space-between", gap: 1.5,
            pt: 2.5, borderTop: "1px solid", borderColor: "divider",
          }}
        >
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
            {project.tags.map((tag) => (
              <Chip
                key={tag} label={tag} size="small" variant="outlined"
                sx={{
                  fontSize: "11px", height: 26, transition: "all 0.2s",
                  "&:hover": { borderColor: accent, color: accent, backgroundColor: accentBg },
                }}
              />
            ))}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {/* Live dashboard button */}
            {project.dashboardUrl && (
              <Button
                variant="outlined"
                size="small"
                href={project.dashboardUrl}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<DashboardOutlinedIcon sx={{ fontSize: 13 }} />}
                endIcon={<OpenInNewIcon sx={{ fontSize: 11 }} />}
                sx={{
                  fontSize: "11px", borderRadius: "8px", px: 1.5,
                  borderColor: accentBorder, color: accent, backgroundColor: accentBg,
                  "&:hover": { backgroundColor: accent, color: "#fff", borderColor: accent },
                }}
              >
                Dashboard live
              </Button>
            )}

            {/* Case study link */}
            <Button
              component={Link}
              to={`/project/${project.id}`}
              variant="text"
              color="primary"
              size="small"
              endIcon={<ArrowForwardIcon className="project-arrow" sx={{ fontSize: 13, transition: "transform 0.2s" }} />}
              sx={{ fontSize: "12px", fontWeight: 600, whiteSpace: "nowrap" }}
            >
              Case study
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}