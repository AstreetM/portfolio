import Hero from "../components/hero/Hero";
import About from "../components/about/About";
import Skills from "../components/skills/Skills";
import ProjectsGrid from "../components/projects/ProjectsGrid";
import Timeline from "../components/timeline/Timeline";
import Contact from "../components/contact/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <ProjectsGrid />
      <Timeline />
      <Contact />
    </>
  );
}
