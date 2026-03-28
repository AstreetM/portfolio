import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import useIsMobile from "../../hooks/useIsMobile";
import SkillsHeader from "./SkillsHeader";
import PipelineFlow from "./PipelineFlow";
import CoreTechGrid from "./CoreTechGrid";

export default function Skills() {
  const isMobile = useIsMobile();

  return (
    <Box
      component="section"
      id="skills"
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
          background:
            "linear-gradient(180deg, #fff 0%, #FAFAFA 30%, #f4f6f0 60%, #fff 100%)",
          zIndex: 0,
        }}
      />

      {/* ── Dots pattern ── */}
      <Box
        className="dots-pattern"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      />

      {/* ── Decorative ring — desktop only ── */}
      {!isMobile && (
        <Box
          sx={{
            position: "absolute",
            top: "5%",
            right: "-60px",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            border: "1px solid rgba(88,102,67,0.05)",
            zIndex: 0,
          }}
        />
      )}

      {/* ── Content ── */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <SkillsHeader />
        <PipelineFlow />
        <CoreTechGrid />
      </Container>
    </Box>
  );
}