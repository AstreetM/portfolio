import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

export default function ProjectsGrid() {
  return (
    <Box
      component="section"
      id="projects"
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
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "flex-end" },
              justifyContent: "space-between",
              gap: 2,
              mb: 5,
            }}
          >
            <Box sx={{ maxWidth: "550px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                <Box sx={{ width: 32, height: "1px", backgroundColor: "primary.main" }} />
                <Typography variant="subtitle2" color="primary">
                  Projets
                </Typography>
              </Box>

              <Typography
                variant="h2"
                sx={{ fontSize: { xs: "1.5rem", sm: "1.8rem", md: "2.2rem" }, mb: 2 }}
              >
                Case{" "}
                <Box component="span" sx={{ color: "primary.main" }}>
                  Studies
                </Box>
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: "text.secondary", fontSize: { xs: "0.88rem", md: "0.95rem" } }}
              >
                Chaque projet est une démonstration concrète : problématique
                business, pipeline technique, et résultats mesurables.
              </Typography>
            </Box>

            <Chip
              label={`${projects.length} projet${projects.length > 1 ? "s" : ""}`}
              sx={{
                backgroundColor: accentBg,
                color: accent,
                border: `1px solid ${accentBorder}`,
                fontSize: "12px",
                fontWeight: 600,
                height: 30,
              }}
            />
          </Box>
        </motion.div>

        {/* ── Project cards ── */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
            >
              <ProjectCard project={project} index={i} />
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
}