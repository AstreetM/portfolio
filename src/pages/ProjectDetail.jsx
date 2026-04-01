import { useParams, Link, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActionArea from "@mui/material/CardActionArea";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Collapse from "@mui/material/Collapse";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import TipsAndUpdatesOutlinedIcon from "@mui/icons-material/TipsAndUpdatesOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import TerminalOutlinedIcon from "@mui/icons-material/TerminalOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import { GithubIcon } from "../components/ui/Icons";
import { projects } from "../data/projects";
import { accent, accentBg, accentBorder } from "../theme/muiTheme";

function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ icon: Icon, label, color = accent }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: "8px",
          backgroundColor: `${color}12`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: color,
        }}
      >
        <Icon sx={{ fontSize: 16 }} />
      </Box>
      <Typography
        variant="subtitle2"
        sx={{ color: color, fontSize: "11px" }}
      >
        {label}
      </Typography>
    </Box>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const [openDecision, setOpenDecision] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) return <Navigate to="/" replace />;

  const currentIndex = projects.findIndex((p) => p.id === id);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <Box component="article" sx={{ pt: "80px" }}>
      {/* ═════════════════════════════════════════
          HERO — Light with subtle bg
          ═════════════════════════════════════════ */}
      <Box
        sx={{
          py: { xs: 5, md: 7 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle gradient background */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(135deg, #f4f6f0 0%, #FAFAFA 40%, #fff 70%, #f4f6f0 100%)`,
            zIndex: 0,
          }}
        />
        {/* Dots pattern overlay */}
        <Box
          className="dots-pattern"
          sx={{
            position: "absolute",
            inset: 0,
            opacity: 0.5,
            zIndex: 0,
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Back link */}
            <Button
              component={Link}
              to="/"
              variant="text"
              startIcon={<ArrowBackIcon sx={{ fontSize: 14 }} />}
              sx={{
                color: "text.secondary",
                fontSize: "13px",
                mb: 3,
                "&:hover": { color: "primary.main" },
              }}
            >
              Retour au portfolio
            </Button>

            {/* 2-column hero */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1.3fr 1fr" },
                gap: { xs: 3, md: 5 },
                alignItems: "center",
              }}
            >
              {/* Left: title block */}
              <Box>
                <Chip
                  icon={<LayersOutlinedIcon sx={{ fontSize: 13, color: `${project.color} !important` }} />}
                  label="Case Study"
                  size="small"
                  sx={{
                    mb: 2,
                    backgroundColor: `${project.color}12`,
                    color: project.color,
                    border: `1px solid ${project.color}30`,
                    fontSize: "10px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                />

                <Typography
                  variant="h1"
                  sx={{ fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.6rem" }, mb: 1 }}
                >
                  {project.title}
                </Typography>

                <Typography
                  sx={{
                    color: "text.secondary",
                    fontSize: "14px",
                    fontWeight: 400,
                    mb: 3,
                    maxWidth: "500px",
                    lineHeight: 1.7,
                  }}
                >
                  {project.subtitle}
                </Typography>

                {/* Tags inline */}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 3 }}>
                  {project.tags.slice(0, 5).map((tag) => (
                    <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ fontSize: "11px", height: 26 }} />
                  ))}
                </Box>

                {/* CTAs */}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                  <Button
                    variant="outlined"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    startIcon={<GithubIcon size={15} />}
                    endIcon={<OpenInNewIcon sx={{ fontSize: 13 }} />}
                    sx={{
                      borderRadius: "10px",
                      px: 3,
                      py: 1.2,
                      fontSize: "13px",
                      borderColor: "divider",
                      color: "text.primary",
                      "&:hover": {
                        borderColor: accent,
                        color: accent,
                        backgroundColor: accentBg,
                      },
                    }}
                  >
                    Code source
                  </Button>

                  {project.dashboardUrl && (
                    <Button
                      variant="contained"
                      color="primary"
                      href={project.dashboardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<DashboardOutlinedIcon sx={{ fontSize: 15 }} />}
                      endIcon={<OpenInNewIcon sx={{ fontSize: 13 }} />}
                      sx={{
                        borderRadius: "10px",
                        px: 3,
                        py: 1.2,
                        fontSize: "13px",
                      }}
                    >
                      Dashboard live
                    </Button>
                  )}
                </Box>
              </Box>

              {/* Right: metrics card */}
              <Paper
                variant="outlined"
                sx={{ borderRadius: "16px", overflow: "hidden" }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                  }}
                >
                  {project.metrics.map((m, i) => (
                    <Box
                      key={m.label}
                      sx={{
                        py: 3,
                        px: 2.5,
                        textAlign: "center",
                        borderRight: i % 2 === 0 ? "1px solid" : "none",
                        borderBottom: i < 2 ? "1px solid" : "none",
                        borderColor: "divider",
                        transition: "background-color 0.2s",
                        "&:hover": { backgroundColor: "#FAFAFA" },
                      }}
                    >
                      <Typography
                        variant="h3"
                        sx={{ fontSize: "1.5rem", color: project.color, lineHeight: 1, mb: 0.5 }}
                      >
                        {m.value}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "text.disabled", fontSize: "10px" }}>
                        {m.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Paper>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* ═════════════════════════════════════════
          CONTENT
          ═════════════════════════════════════════ */}
      <Box
        sx={{
          py: { xs: 6, md: 8 },
          backgroundColor: "#fff",
          position: "relative",
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: "860px", mx: "auto", display: "flex", flexDirection: "column", gap: 7 }}>

          {/* ── Problématique ── */}
          <FadeIn>
            <SectionLabel icon={WarningAmberIcon} label="Problématique" color="#DC2626" />
            <Card
              variant="outlined"
              sx={{
                borderRadius: "14px",
                borderLeft: "3px solid #DC2626",
                backgroundColor: "#FEF2F2",
                borderColor: "#FECACA",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography sx={{ fontSize: "0.95rem", color: "#374151", lineHeight: 1.8 }}>
                  {project.problemStatement}
                </Typography>
              </CardContent>
            </Card>
          </FadeIn>

          {/* ── Solution ── */}
          <FadeIn>
            <SectionLabel icon={TipsAndUpdatesOutlinedIcon} label="Solution" />
            <Card
              variant="outlined"
              sx={{
                borderRadius: "14px",
                borderLeft: `3px solid ${accent}`,
                backgroundColor: accentBg,
                borderColor: accentBorder,
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography sx={{ fontSize: "0.95rem", color: "#374151", lineHeight: 1.8 }}>
                  {project.solution}
                </Typography>
              </CardContent>
            </Card>
          </FadeIn>

          {/* ── Impact ── */}
          <FadeIn>
            <SectionLabel icon={CheckCircleOutlineIcon} label="Impact & Résultats" />
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {project.impact.map((item, i) => (
                <Card
                  key={i}
                  variant="outlined"
                  sx={{
                    borderRadius: "12px",
                    transition: "all 0.2s",
                    "&:hover": {
                      borderColor: accentBorder,
                      backgroundColor: accentBg,
                    },
                  }}
                >
                  <CardContent sx={{ p: 2, display: "flex", alignItems: "flex-start", gap: 1.5, "&:last-child": { pb: 2 } }}>
                    <CheckCircleOutlineIcon sx={{ fontSize: 16, color: accent, mt: 0.3, flexShrink: 0 }} />
                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65 }}>
                      {item}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </FadeIn>

          {/* ── Dashboard Interactif (Streamlit) ── */}
          {project.dashboardUrl && (
            <FadeIn>
              <SectionLabel icon={DashboardOutlinedIcon} label="Dashboard interactif" />
              <Card
                variant="outlined"
                component="a"
                href={project.dashboardUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  borderColor: accentBorder,
                  textDecoration: "none",
                  color: "inherit",
                  display: "block",
                  cursor: "pointer",
                  transition: "all 0.35s ease",
                  "&:hover": {
                    borderColor: accent,
                    boxShadow: "0 8px 30px rgba(88,102,67,0.1)",
                    "& .preview-overlay": { opacity: 1 },
                    "& .preview-img": { transform: "scale(1.02)" },
                  },
                }}
              >
                {/* Preview image with overlay */}
                <Box sx={{ position: "relative", overflow: "hidden" }}>
                  <Box
                    className="preview-img"
                    component="img"
                    src={project.previewImage}
                    alt={`Dashboard ${project.title}`}
                    sx={{
                      width: "100%",
                      height: { xs: "200px", sm: "280px", md: "340px" },
                      objectFit: "cover",
                      objectPosition: "top center",
                      display: "block",
                      transition: "transform 0.5s ease",
                    }}
                  />
                  {/* Hover overlay */}
                  <Box
                    className="preview-overlay"
                    sx={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(88,102,67,0.85)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 1.5,
                      opacity: 0,
                      transition: "opacity 0.3s ease",
                    }}
                  >
                    <DashboardOutlinedIcon sx={{ fontSize: 36, color: "#fff" }} />
                    <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: "1rem" }}>
                      Explorer le dashboard
                    </Typography>
                    <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "0.82rem" }}>
                      Filtres interactifs · Graphiques dynamiques
                    </Typography>
                  </Box>
                </Box>

                {/* Caption bar */}
                <Box
                  sx={{
                    px: 3, py: 2,
                    borderTop: "1px solid", borderColor: "divider",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    backgroundColor: "#FAFAFA",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      sx={{
                        width: 8, height: 8, borderRadius: "50%",
                        backgroundColor: "#22c55e",
                        animation: "pulse 2s infinite",
                        "@keyframes pulse": { "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.4 } },
                      }}
                    />
                    <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "11px" }}>
                      Dashboard Streamlit — cliquez pour explorer en temps réel
                    </Typography>
                  </Box>
                  <OpenInNewIcon sx={{ fontSize: 14, color: "text.disabled" }} />
                </Box>
              </Card>
            </FadeIn>
          )}

          {/* ── Power BI Screenshots with Lightbox ── */}
          {project.dashboardImages && project.dashboardImages.length > 0 && (
            <FadeIn>
              <SectionLabel icon={ImageOutlinedIcon} label="Dashboard Power BI" />

              {/* Main image — clickable for zoom */}
              <Card
                variant="outlined"
                sx={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  mb: 2,
                  borderColor: accentBorder,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    borderColor: accent,
                    "& .zoom-icon": { opacity: 1 },
                  },
                }}
                onClick={() => setLightboxOpen(true)}
              >
                <Box sx={{ position: "relative" }}>
                  <Box
                    component="img"
                    src={project.dashboardImages[selectedImage].src}
                    alt={project.dashboardImages[selectedImage].title}
                    sx={{
                      width: "100%",
                      height: { xs: "220px", sm: "340px", md: "420px" },
                      objectFit: "cover",
                      objectPosition: "top center",
                      display: "block",
                    }}
                  />
                  {/* Zoom icon overlay */}
                  <Box
                    className="zoom-icon"
                    sx={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      width: 36,
                      height: 36,
                      borderRadius: "8px",
                      backgroundColor: "rgba(0,0,0,0.5)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: 0,
                      transition: "opacity 0.25s ease",
                    }}
                  >
                    <ZoomInIcon sx={{ fontSize: 18, color: "#fff" }} />
                  </Box>
                </Box>
                <Box sx={{ px: 3, py: 2, borderTop: "1px solid", borderColor: "divider", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Box>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.9rem", mb: 0.3 }}>
                      {project.dashboardImages[selectedImage].title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.82rem" }}>
                      {project.dashboardImages[selectedImage].description}
                    </Typography>
                  </Box>
                  <Typography variant="caption" sx={{ color: "text.disabled", fontSize: "10px", whiteSpace: "nowrap", ml: 2 }}>
                    Cliquez pour agrandir
                  </Typography>
                </Box>
              </Card>

              {/* Thumbnails selector */}
              <Box sx={{ display: "flex", gap: 1.5 }}>
                {project.dashboardImages.map((img, i) => (
                  <Card
                    key={i}
                    sx={{
                      flex: 1,
                      borderRadius: "10px",
                      border: "2px solid",
                      borderColor: selectedImage === i ? accent : "divider",
                      overflow: "hidden",
                      cursor: "pointer",
                      transition: "all 0.25s ease",
                      opacity: selectedImage === i ? 1 : 0.6,
                      "&:hover": { opacity: 1, borderColor: accentBorder },
                    }}
                    onClick={() => setSelectedImage(i)}
                  >
                    <Box
                      component="img"
                      src={img.src}
                      alt={img.title}
                      sx={{
                        width: "100%",
                        height: { xs: "50px", sm: "70px" },
                        objectFit: "cover",
                        objectPosition: "top center",
                        display: "block",
                      }}
                    />
                    <Box sx={{ px: 1.5, py: 1 }}>
                      <Typography sx={{ fontSize: "10px", fontWeight: 600, color: selectedImage === i ? accent : "text.secondary" }}>
                        {img.title}
                      </Typography>
                    </Box>
                  </Card>
                ))}
              </Box>

              {/* Lightbox Modal */}
              <Dialog
                open={lightboxOpen}
                onClose={() => setLightboxOpen(false)}
                maxWidth="xl"
                PaperProps={{
                  sx: {
                    borderRadius: "12px",
                    overflow: "hidden",
                    backgroundColor: "#0F1410",
                    maxWidth: "95vw",
                    maxHeight: "95vh",
                  },
                }}
              >
                <DialogContent sx={{ p: 0, position: "relative" }}>
                  <Box
                    component="img"
                    src={project.dashboardImages[selectedImage].src}
                    alt={project.dashboardImages[selectedImage].title}
                    sx={{
                      width: "100%",
                      maxHeight: "85vh",
                      objectFit: "contain",
                      display: "block",
                    }}
                  />
                  {/* Bottom bar in lightbox */}
                  <Box
                    sx={{
                      px: 3, py: 2,
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      backgroundColor: "#0F1410",
                    }}
                  >
                    <Box>
                      <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: "0.9rem" }}>
                        {project.dashboardImages[selectedImage].title}
                      </Typography>
                      <Typography sx={{ color: "#9CA3AF", fontSize: "0.8rem" }}>
                        {project.dashboardImages[selectedImage].description}
                      </Typography>
                    </Box>
                    {/* Nav buttons inside lightbox */}
                    <Box sx={{ display: "flex", gap: 1 }}>
                      {project.dashboardImages.map((_, i) => (
                        <Box
                          key={i}
                          onClick={(e) => { e.stopPropagation(); setSelectedImage(i); }}
                          sx={{
                            width: 28, height: 28, borderRadius: "6px",
                            border: "1px solid",
                            borderColor: selectedImage === i ? accent : "#2D332D",
                            backgroundColor: selectedImage === i ? accent : "transparent",
                            color: selectedImage === i ? "#fff" : "#6B7280",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            cursor: "pointer",
                            fontSize: "11px", fontWeight: 600,
                            transition: "all 0.2s",
                            "&:hover": { borderColor: accent },
                          }}
                        >
                          {i + 1}
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </DialogContent>
              </Dialog>
            </FadeIn>
          )}

          {/* ── Data Source ── */}
          <FadeIn>
            <Paper
              variant="outlined"
              sx={{
                borderRadius: "12px",
                p: 2.5,
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              <StorageOutlinedIcon sx={{ color: accent, fontSize: 22 }} />
              <Box>
                <Typography variant="overline" sx={{ color: "primary.main", fontSize: "10px" }}>
                  Source des données
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {project.dataSource}
                </Typography>
              </Box>
            </Paper>
          </FadeIn>

          {/* ── Pipeline ETL — selectable cards ── */}
          <FadeIn>
            <SectionLabel icon={AccountTreeOutlinedIcon} label="Pipeline ETL" />

            {/* Step selector */}
            <Box sx={{ display: "flex", gap: 1, mb: 2.5, overflowX: "auto", pb: 1, "&::-webkit-scrollbar": { display: "none" }, scrollbarWidth: "none" }}>
              {project.steps.map((step, i) => (
                <Card
                  key={step.name}
                  sx={{
                    minWidth: "120px",
                    flex: "0 0 auto",
                    borderRadius: "12px",
                    border: "1px solid",
                    borderColor: activeStep === i ? accent : "divider",
                    backgroundColor: activeStep === i ? accentBg : "#fff",
                    boxShadow: activeStep === i ? `0 2px 8px rgba(88,102,67,0.1)` : "none",
                    transition: "all 0.25s ease",
                  }}
                >
                  <CardActionArea onClick={() => setActiveStep(i)} sx={{ p: 0 }}>
                    <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                      <Typography
                        sx={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "10px",
                          color: activeStep === i ? accent : "text.disabled",
                          fontWeight: 600,
                          mb: 0.5,
                        }}
                      >
                        0{i + 1}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: activeStep === i ? 600 : 500,
                          fontSize: "0.82rem",
                          color: activeStep === i ? "text.primary" : "text.secondary",
                        }}
                      >
                        {step.name}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              ))}
            </Box>

            {/* Step detail */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <Card
                  variant="outlined"
                  sx={{ borderRadius: "14px", borderColor: accentBorder, overflow: "hidden" }}
                >
                  <Box sx={{ height: 3, backgroundColor: accent }} />
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ fontSize: "1rem", mb: 1.5 }}>
                      {project.steps[activeStep].name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8 }}>
                      {project.steps[activeStep].description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </FadeIn>

          {/* ── Architecture ── */}
          <FadeIn>
            <SectionLabel icon={LayersOutlinedIcon} label="Architecture" />
            <Paper
              variant="outlined"
              sx={{
                borderRadius: "14px",
                p: 3,
                backgroundColor: "#FAFAFA",
                overflow: "auto",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <TerminalOutlinedIcon sx={{ fontSize: 14, color: accent }} />
                <Typography variant="overline" sx={{ color: accent, fontSize: "10px" }}>
                  architecture.txt
                </Typography>
              </Box>
              <Box
                component="pre"
                sx={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: { xs: "10px", md: "12px" },
                  lineHeight: 1.8,
                  color: "text.secondary",
                  whiteSpace: "pre",
                  m: 0,
                }}
              >
                {project.architectureDiagram}
              </Box>
            </Paper>
          </FadeIn>

          {/* ── Design Decisions — collapsible ── */}
          <FadeIn>
            <SectionLabel icon={TipsAndUpdatesOutlinedIcon} label="Décisions de conception" />
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {project.designDecisions.map((dd, i) => (
                <Card
                  key={i}
                  variant="outlined"
                  sx={{
                    borderRadius: "12px",
                    borderColor: openDecision === i ? accentBorder : "divider",
                    backgroundColor: openDecision === i ? "#fff" : "#FAFAFA",
                    transition: "all 0.25s",
                  }}
                >
                  <CardActionArea
                    onClick={() => setOpenDecision(openDecision === i ? null : i)}
                    disableRipple
                    sx={{ p: 0 }}
                  >
                    <CardContent
                      sx={{
                        p: 2.5,
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        "&:last-child": { pb: 2.5 },
                      }}
                    >
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: "7px",
                          backgroundColor: openDecision === i ? accent : "#F3F4F6",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: openDecision === i ? "#fff" : "text.disabled",
                          flexShrink: 0,
                          transition: "all 0.25s",
                        }}
                      >
                        <ExpandMoreIcon
                          sx={{
                            fontSize: 16,
                            transform: openDecision === i ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.25s",
                          }}
                        />
                      </Box>
                      <Typography sx={{ fontWeight: 600, fontSize: "0.88rem", flex: 1 }}>
                        {dd.question}
                      </Typography>
                    </CardContent>
                  </CardActionArea>

                  <Collapse in={openDecision === i}>
                    <Box sx={{ px: 2.5, pb: 2.5, pl: 7 }}>
                      <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.8 }}>
                        {dd.answer}
                      </Typography>
                    </Box>
                  </Collapse>
                </Card>
              ))}
            </Box>
          </FadeIn>

          {/* ── Insights ── */}
          <FadeIn>
            <SectionLabel icon={TipsAndUpdatesOutlinedIcon} label="Insights & Décisions Data" color="#D97706" />
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {project.insights.map((insight, i) => (
                <Card
                  key={i}
                  variant="outlined"
                  sx={{
                    borderRadius: "12px",
                    borderLeft: "3px solid #F59E0B",
                    backgroundColor: "#FFFBEB",
                    borderColor: "#FDE68A",
                  }}
                >
                  <CardContent sx={{ p: 2, display: "flex", alignItems: "flex-start", gap: 1.5, "&:last-child": { pb: 2 } }}>
                    <TipsAndUpdatesOutlinedIcon sx={{ fontSize: 15, color: "#D97706", mt: 0.2, flexShrink: 0 }} />
                    <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.7 }}>
                      {insight}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </FadeIn>

          {/* ── Stack technique ── */}
          <FadeIn>
            <Typography variant="h6" sx={{ fontSize: "1rem", mb: 2 }}>
              Stack technique
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {project.techStack.map((tech) => (
                <Chip
                  key={tech}
                  label={tech}
                  size="small"
                  sx={{
                    height: 28,
                    transition: "all 0.2s",
                    "&:hover": {
                      backgroundColor: accent,
                      color: "#fff",
                      borderColor: accent,
                    },
                  }}
                />
              ))}
            </Box>
          </FadeIn>

          {/* ── Bottom CTA ── */}
          <FadeIn>
            <Paper
              variant="outlined"
              sx={{
                borderRadius: "16px",
                p: 3.5,
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Box>
                <Typography variant="h6" sx={{ fontSize: "1rem", mb: 0.5 }}>
                  Voir le code complet
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Pipeline ETL, tests, DAGs Airflow — tout est open source.
                </Typography>
              </Box>
              <Button
                variant="outlined"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<GithubIcon size={15} />}
                endIcon={<OpenInNewIcon sx={{ fontSize: 13 }} />}
                sx={{
                  borderRadius: "10px",
                  px: 3,
                  py: 1.2,
                  fontSize: "13px",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  borderColor: "divider",
                  color: "text.primary",
                  "&:hover": {
                    borderColor: accent,
                    color: accent,
                    backgroundColor: accentBg,
                  },
                }}
              >
                GitHub
              </Button>
            </Paper>
          </FadeIn>

          {/* ── Next project ── */}
          {nextProject && nextProject.id !== project.id && (
            <FadeIn>
              <Box sx={{ textAlign: "center" }}>
                <Typography variant="caption" sx={{ color: "text.disabled", display: "block", mb: 1 }}>
                  Projet suivant
                </Typography>
                <Button
                  component={Link}
                  to={`/project/${nextProject.id}`}
                  variant="text"
                  color="primary"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
                  sx={{ fontSize: "14px", fontWeight: 600 }}
                >
                  {nextProject.title}
                </Button>
              </Box>
            </FadeIn>
          )}

          {/* ── Back link ── */}
          <Box sx={{ textAlign: "center", pt: 1 }}>
            <Button
              component={Link}
              to="/"
              variant="text"
              startIcon={<ArrowBackIcon sx={{ fontSize: 14 }} />}
              sx={{
                color: "text.secondary",
                fontSize: "13px",
                "&:hover": { color: "primary.main" },
              }}
            >
              Retour au portfolio
            </Button>
          </Box>
        </Box>
        </Container>
      </Box>
    </Box>
  );
}