import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import ProjectCardHeader from "./ProjectCardHeader";
import ProjectMetrics from "./ProjectMetrics";
import ProjectTags from "./ProjectTags";

export default function ProjectCard({ project, index }) {
  return (
    <Card
      sx={{
        borderRadius: "20px",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.06)",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 16px 48px rgba(88,102,67,0.12)",
          borderColor: "rgba(88,102,67,0.15)",
        },
      }}
    >
      {/* Top accent gradient */}
      <Box
        sx={{
          height: "4px",
          background: `linear-gradient(90deg, ${project.color}, ${project.color}88, transparent)`,
        }}
      />

      <ProjectCardHeader project={project} index={index} />
      <ProjectMetrics metrics={project.metrics} />
      <ProjectTags project={project} />
    </Card>
  );
}