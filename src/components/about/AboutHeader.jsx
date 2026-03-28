import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { accent } from "../../theme/muiTheme";

export default function AboutHeader() {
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
            À propos
          </Typography>
        </Box>

        {/* Title */}
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "1.6rem", sm: "2rem", md: "2.5rem" },
            color: "text.primary",
            mb: 2,
          }}
        >
          De l'E-Business
          <br />
          <Box component="span" sx={{ color: "primary.main" }}>
            à la Data Engineering
          </Box>
        </Typography>

        {/* Description */}
        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "0.9rem", md: "1.05rem" },
            color: "text.secondary",
            lineHeight: 1.75,
            maxWidth: "560px",
          }}
        >
          Mon parcours m'a appris que les données sans structure ne valent
          rien. J'ai choisi de me spécialiser dans ce qui transforme des
          données brutes en{" "}
          <Box
            component="strong"
            sx={{ color: "text.primary", fontWeight: 500 }}
          >
            outils de décision
          </Box>
          .
        </Typography>
      </Box>
    </motion.div>
  );
}