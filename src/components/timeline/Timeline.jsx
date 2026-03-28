import TimelineHeader from "./TimelineHeader";
import DiplomaSection from "./DiplomaSection";
import ExperienceSection from "./ExperienceSection";
import CertificationSection from "./CertificationSection";

export default function Timeline() {
  return (
    <section
      id="timeline"
      style={{ padding: "100px 0", backgroundColor: "#fff" }}
      aria-label="Parcours professionnel et formation"
    >
      <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 32px" }}>
        <TimelineHeader />
        <div style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
          <DiplomaSection />
          <ExperienceSection />
          <CertificationSection />
        </div>
      </div>
    </section>
  );
}
