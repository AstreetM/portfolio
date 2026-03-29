import Box from "@mui/material/Box";
import Hero from "../components/hero/Hero";
import About from "../components/about/About";
import Skills from "../components/skills/Skills";
import ProjectsGrid from "../components/projects/ProjectsGrid";
import Timeline from "../components/timeline/Timeline";
import Contact from "../components/contact/Contact";

function SectionDivider() {
  return <div className="section-separator" />;
}

export default function Home() {
  return (
    <Box component="main">
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <ProjectsGrid />
      <SectionDivider />
      <Timeline />
      <SectionDivider />
      <Contact />
    </Box>
  );
}