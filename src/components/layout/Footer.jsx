import FooterCTA from "./FooterCTA";
import FooterContent from "./FooterContent";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0F1410", color: "#fff" }}>
      <FooterCTA />
      <FooterContent />
      <FooterBottom />
    </footer>
  );
}