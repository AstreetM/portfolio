import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import useIsMobile from "../../hooks/useIsMobile";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";
import { accentBg, accent, accentBorder } from "../../theme/muiTheme";

export default function ProjectsGrid() {
  const isMobile = useIsMobile();

  return (
    <Box
      component="section"
      id="projects"
      sx={{
        py: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#fff",
      }}
    >
      {/* ── Background gradient arc ── */}
      <Box
        sx={{
          position: "absolute",
          top: "15%",
          right: "-10%",
          width: "70%",
          height: "80%",
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${accentBg} 0%, rgba(88,102,67,0.03) 50%, transparent 100%)`,
          filter: "blur(60px)",
          zIndex: 0,
        }}
      />

      {/* ── Decorative elements — desktop only ── */}
      {!isMobile && (
        <>
          <Box
            sx={{
              position: "absolute",
              top: "8%",
              left: "5%",
              width: 180,
              height: 180,
              borderRadius: "50%",
              border: "1px solid rgba(88,102,67,0.06)",
              zIndex: 0,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: "10%",
              right: "8%",
              width: 100,
              height: 100,
              borderRadius: "16px",
              border: "1px solid rgba(88,102,67,0.05)",
              transform: "rotate(15deg)",
              zIndex: 0,
            }}
          />
        </>
      )}

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "flex-start", md: "flex-end" },
              justifyContent: "space-between",
              gap: 3,
              mb: 7,
            }}
          >
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                <Box sx={{ width: 32, height: "1px", backgroundColor: "primary.main" }} />
                <Typography variant="subtitle2" color="primary">
                  Projets
                </Typography>
              </Box>

              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "1.6rem", sm: "2rem", md: "2.5rem" },
                  color: "text.primary",
                  mb: 1.5,
                }}
              >
                Case{" "}
                <Box component="span" sx={{ color: "primary.main" }}>
                  Studies
                </Box>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  maxWidth: 500,
                  fontSize: { xs: "0.9rem", md: "1rem" },
                }}
              >
                Chaque projet est conçu comme une démonstration concrète :
                problématique business, pipeline technique, et résultats mesurables.
              </Typography>
            </Box>

            <Chip
              label={`${projects.length} projets`}
              sx={{
                backgroundColor: accentBg,
                color: accent,
                border: `1px solid ${accentBorder}`,
                fontSize: "12px",
                fontWeight: 600,
                height: 32,
                px: 0.5,
              }}
            />
          </Box>
        </motion.div>

        {/* ── Project cards ── */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 3, md: 4 } }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <ProjectCard project={project} index={i} />
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
}