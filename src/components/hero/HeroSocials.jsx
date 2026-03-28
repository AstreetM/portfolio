import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { personal } from "../../data/personal";

const socialLinks = [
  { href: personal.github, icon: <GithubIcon size={18} />, label: "GitHub", external: true },
  { href: personal.linkedin, icon: <LinkedinIcon size={18} />, label: "LinkedIn", external: true },
  { href: `mailto:${personal.email}`, icon: <EmailOutlinedIcon sx={{ fontSize: 18 }} />, label: "Email", external: false },
];

export default function HeroSocials({ centered = false }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: centered ? "center" : "flex-start",
          gap: 1,
        }}
      >
        {socialLinks.map((social) => (
          <Tooltip key={social.label} title={social.label}>
            <IconButton
              component="a"
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noopener noreferrer" : undefined}
              aria-label={social.label}
              sx={{
                width: 42,
                height: 42,
                borderRadius: "10px",
                border: "1px solid",
                borderColor: "divider",
                color: "text.secondary",
                transition: "all 0.25s ease",
                "&:hover": {
                  color: "primary.main",
                  borderColor: "primary.main",
                  backgroundColor: "rgba(88,102,67,0.06)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              {social.icon}
            </IconButton>
          </Tooltip>
        ))}
      </Box>
    </motion.div>
  );
}