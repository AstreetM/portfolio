import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import { personal } from "../../data/personal";

export default function HeroCTA({ onScrollTo, centered = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: centered ? "center" : "flex-start",
          gap: 1.5,
          mb: 4,
        }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={() => onScrollTo("projects")}
          sx={{
            px: 3.5,
            py: 1.4,
            fontSize: "14px",
          }}
        >
          Voir mes projets
        </Button>

        <Button
          variant="outlined"
          color="primary"
          onClick={() => onScrollTo("contact")}
          sx={{
            px: 3.5,
            py: 1.4,
            fontSize: "14px",
          }}
        >
          Me contacter
        </Button>

        <Button
          variant="text"
          href={personal.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<FileDownloadOutlinedIcon sx={{ fontSize: 18 }} />}
          sx={{
            color: "text.secondary",
            fontSize: "13px",
            px: 2,
            py: 1.4,
            "&:hover": {
              color: "primary.main",
              backgroundColor: "rgba(88,102,67,0.06)",
            },
          }}
        >
          Télécharger CV
        </Button>
      </Box>
    </motion.div>
  );
}