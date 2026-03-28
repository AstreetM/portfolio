import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import useIsMobile from "../../hooks/useIsMobile";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroCTA from "./HeroCTA";
import HeroAvatar from "./HeroAvatar";
import HeroSocials from "./HeroSocials";
import HeroTechStack from "./HeroTechStack";

export default function Hero() {
  const isMobile = useIsMobile();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box
      component="section"
      id="hero"
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        pt: { xs: "80px", md: "90px" },
        pb: { xs: "80px", md: "40px" },
        backgroundColor: "background.default",
      }}
    >
      <HeroBackground />

      <Container
        maxWidth="lg"
        sx={{ position: "relative", zIndex: 1 }}
      >
        {isMobile ? (
          /* ══ Mobile: stacked layout ══ */
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <HeroAvatar />
            <Box sx={{ textAlign: "center" }}>
              <HeroContent centered />
              <HeroCTA onScrollTo={scrollTo} centered />
              <HeroSocials centered />
            </Box>
            <HeroTechStack />
          </Box>
        ) : (
          /* ══ Desktop: Bento Grid layout ══ */
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <HeroContent />
              <HeroCTA onScrollTo={scrollTo} />
              <HeroSocials />
            </Grid>
            <Grid item xs={12} md={5}>
              <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <HeroAvatar />
                <HeroTechStack />
              </Box>
            </Grid>
          </Grid>
        )}

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            position: "absolute",
            bottom: isMobile ? "16px" : "32px",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
              cursor: "pointer",
            }}
            onClick={() => scrollTo("about")}
          >
            <Typography
              variant="overline"
              sx={{ color: "text.disabled", fontSize: "10px" }}
            >
              scroll
            </Typography>
            <KeyboardArrowDownIcon
              sx={{ fontSize: 18, color: "text.disabled" }}
            />
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  );
}