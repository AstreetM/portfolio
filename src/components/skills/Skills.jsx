import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import SkillsHeader from "./SkillsHeader";
import PipelineFlow from "./PipelineFlow";
import CoreTechGrid from "./CoreTechGrid";

export default function Skills() {
  return (
    <Box
      component="section"
      id="skills"
      sx={{
        py: { xs: 8, md: 10 },
        backgroundColor: "#FAFAFA",
      }}
    >
      <Container maxWidth="lg">
        <SkillsHeader />
        <PipelineFlow />
        <CoreTechGrid />
      </Container>
    </Box>
  );
}