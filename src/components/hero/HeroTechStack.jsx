import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import { techStack } from "../../data/skills";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

const techCategories = {
  Python: "Langage",
  SQL: "Langage",
  "Power BI": "Visualisation",
  SSIS: "ETL",
  "Apache Airflow": "Orchestration",
  Docker: "DevOps",
  pandas: "Librairie",
  "SQL Server": "Base de données",
  Git: "Versioning",
  pytest: "Testing",
};

export default function HeroTechStack() {
  return (
    <Box sx={{ mt: 4, maxWidth: "340px", width: "100%" }}>
      <Typography
        variant="overline"
        sx={{
          display: "block",
          color: "text.disabled",
          mb: 1.5,
          textAlign: "center",
          fontSize: "10px",
        }}
      >
        Stack technique
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          justifyContent: "center",
        }}
      >
        {techStack.map((tech, i) => (
          <motion.div
            key={tech}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + i * 0.05 }}
          >
            <Tooltip
              title={techCategories[tech] || tech}
              placement="bottom"
            >
              <Chip
                label={tech}
                size="small"
                sx={{
                  fontSize: "11px",
                  height: "28px",
                  backgroundColor: accentBg,
                  color: accent,
                  border: `1px solid ${accentBorder}`,
                  cursor: "default",
                  "&:hover": {
                    backgroundColor: accent,
                    color: "#fff",
                    borderColor: accent,
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 12px rgba(88,102,67,0.2)",
                  },
                }}
              />
            </Tooltip>
          </motion.div>
        ))}
      </Box>
    </Box>
  );
}