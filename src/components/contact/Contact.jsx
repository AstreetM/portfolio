import { useState } from "react";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { personal } from "../../data/personal";
import useIsMobile from "../../hooks/useIsMobile";
import { accent, accentBg, accentBorder } from "../../theme/muiTheme";

const roles = ["Data Engineer", "Data Analyst", "BI Developer", "ETL Developer"];

const channels = [
  { icon: PhoneOutlinedIcon, label: "Téléphone", value: personal.phone, href: `tel:${personal.phone}` },
  { icon: LinkedinIcon, label: "LinkedIn", value: "astrit-mustafa", href: personal.linkedin, external: true, isSvg: true },
  { icon: GithubIcon, label: "GitHub", value: "AstreetM", href: personal.github, external: true, isSvg: true },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const isMobile = useIsMobile();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <Box
      component="section"
      id="contact"
      sx={{ py: { xs: 8, md: 10 }, backgroundColor: "#FAFAFA" }}
    >
      <Container maxWidth="lg">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ mb: 5, maxWidth: "550px" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Box sx={{ width: 32, height: "1px", backgroundColor: "primary.main" }} />
              <Typography variant="subtitle2" color="primary">
                Contact
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{ fontSize: { xs: "1.5rem", sm: "1.8rem", md: "2.2rem" }, mb: 2 }}
            >
              Travaillons{" "}
              <Box component="span" sx={{ color: "primary.main" }}>
                ensemble
              </Box>
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: "text.secondary", fontSize: { xs: "0.88rem", md: "0.95rem" } }}
            >
              Activement à la recherche d'une opportunité en Data Engineering ou
              Data Analytics. Contactez-moi — je réponds sous 24h.
            </Typography>
          </Box>
        </motion.div>

        {/* ── 2-column layout ── */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr" },
            gap: 3,
          }}
        >
          {/* ═══ Left: Contact methods ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {/* Email primary card */}
              <Card
                variant="outlined"
                sx={{
                  borderRadius: "16px",
                  borderLeft: `3px solid ${accent}`,
                }}
              >
                <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2.5 }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: "11px",
                        backgroundColor: accent,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        flexShrink: 0,
                      }}
                    >
                      <EmailOutlinedIcon sx={{ fontSize: 22 }} />
                    </Box>
                    <Box>
                      <Typography variant="overline" sx={{ color: "primary.main", fontSize: "10px" }}>
                        Moyen de contact préféré
                      </Typography>
                      <Typography sx={{ fontWeight: 600, fontSize: "1.05rem" }}>
                        {personal.email}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                    <Button
                      variant="contained"
                      color="primary"
                      href={`mailto:${personal.email}`}
                      startIcon={<SendOutlinedIcon sx={{ fontSize: 14 }} />}
                      sx={{ borderRadius: "10px", px: 3, py: 1.2, fontSize: "13px" }}
                    >
                      Envoyer un email
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={copyEmail}
                      startIcon={
                        copied
                          ? <CheckIcon sx={{ fontSize: 14, color: accent }} />
                          : <ContentCopyIcon sx={{ fontSize: 14 }} />
                      }
                      sx={{
                        borderRadius: "10px",
                        px: 2.5,
                        py: 1.2,
                        fontSize: "12px",
                        fontFamily: "'JetBrains Mono', monospace",
                        borderColor: copied ? accent : "divider",
                        color: copied ? accent : "text.secondary",
                        "&:hover": {
                          borderColor: accent,
                          color: accent,
                          backgroundColor: accentBg,
                        },
                      }}
                    >
                      {copied ? "Copié !" : "Copier"}
                    </Button>
                  </Box>
                </CardContent>
              </Card>

              {/* Other channels */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                  gap: 1.5,
                }}
              >
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <Card
                      key={ch.label}
                      variant="outlined"
                      sx={{
                        borderRadius: "12px",
                        transition: "all 0.25s ease",
                        "&:hover": {
                          borderColor: accentBorder,
                          boxShadow: "0 2px 12px rgba(88,102,67,0.05)",
                          "& .channel-icon": {
                            backgroundColor: accent,
                            color: "#fff",
                            borderColor: accent,
                          },
                        },
                      }}
                    >
                      <CardContent
                        component="a"
                        href={ch.href}
                        target={ch.external ? "_blank" : undefined}
                        rel={ch.external ? "noopener noreferrer" : undefined}
                        sx={{
                          p: 2.5,
                          "&:last-child": { pb: 2.5 },
                          textDecoration: "none",
                          color: "inherit",
                          display: "flex",
                          flexDirection: "column",
                          gap: 1.5,
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <Box
                            className="channel-icon"
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: "8px",
                              backgroundColor: accentBg,
                              border: `1px solid ${accentBorder}`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: accent,
                              transition: "all 0.25s ease",
                            }}
                          >
                            {ch.isSvg ? <Icon size={15} /> : <Icon sx={{ fontSize: 15 }} />}
                          </Box>
                          {ch.external && (
                            <OpenInNewIcon sx={{ fontSize: 12, color: "text.disabled" }} />
                          )}
                        </Box>
                        <Box>
                          <Typography variant="caption" sx={{ color: "text.disabled", fontSize: "10px" }}>
                            {ch.label}
                          </Typography>
                          <Typography sx={{ fontWeight: 600, fontSize: "0.82rem" }}>
                            {ch.value}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  );
                })}
              </Box>
            </Box>
          </motion.div>

          {/* ═══ Right: Availability ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <Card
              variant="outlined"
              sx={{ borderRadius: "16px", height: "100%", display: "flex", flexDirection: "column" }}
            >
              {/* Header */}
              <CardContent sx={{ pb: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      backgroundColor: accent,
                      animation: "pulse 2s infinite",
                      "@keyframes pulse": {
                        "0%, 100%": { opacity: 1 },
                        "50%": { opacity: 0.4 },
                      },
                    }}
                  />
                  <Typography sx={{ fontWeight: 600, fontSize: "13px", color: accent }}>
                    Disponible maintenant
                  </Typography>
                </Box>

                <Typography variant="h6" sx={{ fontSize: "1.1rem", mb: 0.5 }}>
                  Prêt à rejoindre votre équipe data
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, mb: 2 }}>
                  Mon approche allie rigueur technique et compréhension des enjeux métier.
                </Typography>
              </CardContent>

              {/* Roles */}
              <Box sx={{ px: 2, pb: 0, flex: 1 }}>
                <Typography variant="overline" sx={{ color: "primary.main", fontSize: "10px", px: 1 }}>
                  Postes recherchés
                </Typography>
                <Box sx={{ mt: 1 }}>
                  {roles.map((role) => (
                    <Box
                      key={role}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        py: 1.2,
                        px: 1,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        "&:last-child": { borderBottom: "none" },
                      }}
                    >
                      <Box
                        sx={{
                          width: 5,
                          height: 5,
                          borderRadius: "2px",
                          backgroundColor: accent,
                          flexShrink: 0,
                        }}
                      />
                      <Typography sx={{ fontSize: "0.85rem", fontWeight: 500 }}>
                        {role}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              {/* Location */}
              <Box sx={{ px: 3, py: 2 }}>
                <Paper
                  variant="outlined"
                  sx={{
                    borderRadius: "10px",
                    p: 1.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <PlaceOutlinedIcon sx={{ color: accent, fontSize: 16 }} />
                  <Box>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 500 }}>
                      Belgique — Permis B + véhiculé
                    </Typography>
                    <Typography variant="caption" sx={{ color: "text.disabled", fontSize: "10px" }}>
                      Mobilité Liège · Namur · Bruxelles
                    </Typography>
                  </Box>
                </Paper>
              </Box>

              {/* CV button */}
              <Box sx={{ px: 3, pb: 2.5 }}>
                <Button
                  variant="outlined"
                  fullWidth
                  href={personal.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<FileDownloadOutlinedIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    borderRadius: "10px",
                    py: 1.3,
                    fontSize: "13px",
                    borderColor: accentBorder,
                    color: accent,
                    backgroundColor: accentBg,
                    "&:hover": {
                      backgroundColor: accent,
                      color: "#fff",
                      borderColor: accent,
                    },
                  }}
                >
                  Télécharger mon CV
                </Button>
              </Box>
            </Card>
          </motion.div>
        </Box>
      </Container>

      {/* ── Toast via MUI Snackbar ── */}
      <Snackbar
        open={copied}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        sx={{ "& .MuiPaper-root": { borderRadius: "10px" } }}
      >
        <Alert
          icon={<CheckIcon sx={{ fontSize: 16 }} />}
          severity="success"
          sx={{
            backgroundColor: "#0F1410",
            color: "#fff",
            "& .MuiAlert-icon": { color: accent },
            fontFamily: "'Outfit', sans-serif",
            fontSize: "13px",
          }}
        >
          Email copié dans le presse-papiers
        </Alert>
      </Snackbar>
    </Box>
  );
}