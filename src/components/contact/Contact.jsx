import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { personal } from "../../data/personal";
import ContactHeader from "./ContactHeader";
import EmailPrimary from "./EmailPrimary";
import ChannelGrid from "./ChannelGrid";
import AvailabilityCard from "./AvailabilityCard";
import Toast from "./Toast";

const channels = [
  { icon: Phone, label: "Téléphone", value: personal.phone, href: `tel:${personal.phone}` },
  { icon: LinkedinIcon, label: "LinkedIn", value: "astrit-mustafa", href: personal.linkedin, external: true },
  { icon: GithubIcon, label: "GitHub", value: "AstreetM", href: personal.github, external: true },
];

export default function Contact() {
  const [toast, setToast] = useState({ visible: false, message: "" });
  const [emailCopied, setEmailCopied] = useState(false);

  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: "" }), 2500);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setEmailCopied(true);
      showToast("Email copié !");
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section id="contact" style={{ padding: "100px 0", backgroundColor: "#FAFAFA" }} aria-label="Contact">
      <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 32px" }}>
        <ContactHeader />

        <div className="grid md:grid-cols-5 gap-8">
          {/* Left: Contact channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-3"
          >
            <EmailPrimary emailCopied={emailCopied} onCopy={copyEmail} />
            <ChannelGrid channels={channels} />
          </motion.div>

          {/* Right: Availability card */}
          <AvailabilityCard />
        </div>
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </section>
  );
}