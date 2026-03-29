import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

const stats = [
  { value: "2", label: "Projets ETL" },
  { value: "155K+", label: "Lignes traitées" },
  { value: "34", label: "Tests unitaires" },
  { value: "5", label: "DAGs Airflow" },
];

export default function StatsBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Paper
        variant="outlined"
        sx={{
          borderRadius: "14px",
          mb: 5,
          overflow: "hidden",
          backgroundColor: "#fff",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(4, 1fr)" },
          }}
        >
          {stats.map((stat, i) => (
            <Box
              key={stat.label}
              sx={{
                py: 2.5,
                px: 2,
                textAlign: "center",
                borderRight: i < stats.length - 1 ? { sm: "1px solid" } : "none",
                borderBottom: i < 2 ? { xs: "1px solid", sm: "none" } : "none",
                borderColor: "divider",
                transition: "background-color 0.2s",
                "&:hover": {
                  backgroundColor: "#FAFAFA",
                },
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: "1.3rem", md: "1.5rem" },
                  color: "primary.main",
                  lineHeight: 1,
                  mb: 0.5,
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  fontSize: "11px",
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Paper>
    </motion.div>
  );
}