import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import { dark, darkBorder, accent } from "../../theme/muiTheme";

const counters = [
  { value: "5", label: "Étapes" },
  { value: "10+", label: "Outils" },
  { value: "2", label: "Projets prod" },
];

export default function SkillsHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
    >
      <Box sx={{ mb: 5 }}>
        {/* Section label */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
          <Box sx={{ width: 32, height: "1px", backgroundColor: "primary.main" }} />
          <Typography variant="subtitle2" color="primary">
            Compétences
          </Typography>
        </Box>

        {/* Title + counters row */}
        <Grid container spacing={3} alignItems="flex-end">
          {/* Left: title + description */}
          <Grid item xs={12} md={7}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.6rem", sm: "2rem", md: "2.5rem" },
                color: "text.primary",
                mb: 1.5,
              }}
            >
              Mon pipeline,{" "}
              <Box component="span" sx={{ color: "primary.main" }}>
                mes outils
              </Box>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "0.88rem", md: "1rem" },
                color: "text.secondary",
                maxWidth: "500px",
              }}
            >
              Chaque compétence a sa place dans le pipeline.
              De la source jusqu'à la décision.
            </Typography>
          </Grid>

          {/* Right: counters */}
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                justifyContent: { xs: "flex-start", md: "flex-end" },
              }}
            >
              {counters.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      px: 2.5,
                      py: 1.8,
                      borderRadius: "12px",
                      backgroundColor: dark,
                      border: `1px solid ${darkBorder}`,
                      textAlign: "center",
                      minWidth: 80,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: accent,
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: "1.3rem",
                        color: "primary.main",
                        lineHeight: 1,
                        mb: 0.3,
                      }}
                    >
                      {s.value}
                    </Typography>
                    <Typography
                      variant="overline"
                      sx={{
                        color: "text.disabled",
                        fontSize: "9px",
                        display: "block",
                        lineHeight: 1.3,
                      }}
                    >
                      {s.label}
                    </Typography>
                  </Paper>
                </motion.div>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </motion.div>
  );
}