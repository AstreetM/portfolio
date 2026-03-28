import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import useIsMobile from "../../hooks/useIsMobile";
import AboutHeader from "./AboutHeader";
import StatsBar from "./StatsBar";
import HighlightsGrid from "./HighlightsGrid";
import CurrentStatus from "./CurrentStatus";

export default function About() {
  const isMobile = useIsMobile();

  return (
    <Box
      component="section"
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Background gradient ── */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(168deg, #fff 0%, #f4f6f0 35%, #fff 65%, #FAFAFA 100%)",
          zIndex: 0,
        }}
      />

      {/* ── Decorative circle outline — top right ── */}
      {!isMobile && (
        <Box
          sx={{
            position: "absolute",
            top: "-120px",
            right: "-80px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            border: "1px solid rgba(88,102,67,0.06)",
            zIndex: 0,
          }}
        />
      )}

      {/* ── Decorative blob — bottom left ── */}
      <Box
        sx={{
          position: "absolute",
          bottom: "-60px",
          left: "-40px",
          width: isMobile ? "150px" : "250px",
          height: isMobile ? "150px" : "250px",
          borderRadius: "50%",
          backgroundColor: "rgba(88,102,67,0.03)",
          zIndex: 0,
        }}
      />

      {/* ── Content ── */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <AboutHeader />
        <StatsBar />
        <HighlightsGrid />
        <CurrentStatus />
      </Container>
    </Box>
  );
}