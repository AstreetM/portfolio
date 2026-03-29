import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function SkillsHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <Box sx={{ mb: 5, maxWidth: "600px" }}>
        {/* Label */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
          <Box sx={{ width: 32, height: "1px", backgroundColor: "primary.main" }} />
          <Typography variant="subtitle2" color="primary">
            Compétences
          </Typography>
        </Box>

        {/* Title */}
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "1.5rem", sm: "1.8rem", md: "2.2rem" },
            mb: 2,
          }}
        >
          Mon pipeline,{" "}
          <Box component="span" sx={{ color: "primary.main" }}>
            mes outils
          </Box>
        </Typography>

        {/* Description */}
        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            fontSize: { xs: "0.88rem", md: "0.95rem" },
            lineHeight: 1.8,
          }}
        >
          Chaque compétence a sa place dans le pipeline.
          De la source jusqu'à la décision.
        </Typography>
      </Box>
    </motion.div>
  );
}