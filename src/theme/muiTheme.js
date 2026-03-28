import { createTheme } from "@mui/material/styles";

// ═══════════════════════════════════════════════
// Design Tokens
// ═══════════════════════════════════════════════

const accent = "#586643";
const accentLight = "#6B7D52";
const accentDark = "#455234";
const accentBg = "#f4f6f0";
const accentBorder = "#cdd7bc";
const dark = "#0F1410";
const darkCard = "#1A1F1A";
const darkBorder = "#2D332D";

// ═══════════════════════════════════════════════
// Theme
// ═══════════════════════════════════════════════

const muiTheme = createTheme({
  // ── Breakpoints ──
  breakpoints: {
    values: {
      xs: 0,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
    },
  },

  // ── Palette ──
  palette: {
    primary: {
      main: accent,
      light: accentLight,
      dark: accentDark,
      contrastText: "#fff",
    },
    secondary: {
      main: "#6B7280",
      light: "#9CA3AF",
      dark: "#374151",
    },
    background: {
      default: "#FAFAFA",
      paper: "#fff",
    },
    text: {
      primary: "#1A1A1A",
      secondary: "#6B7280",
      disabled: "#9CA3AF",
    },
    divider: "#E5E7EB",
    success: { main: accent },
    error: { main: "#DC2626" },
    warning: { main: "#D97706" },
    info: { main: "#3B82F6" },
  },

  // ── Typography ──
  typography: {
    fontFamily: "'DM Sans', sans-serif",
    h1: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 800,
      lineHeight: 1.1,
      letterSpacing: "-0.03em",
    },
    h2: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 800,
      lineHeight: 1.15,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 700,
      lineHeight: 1.3,
    },
    h4: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 700,
      lineHeight: 1.3,
    },
    h5: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 600,
    },
    h6: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 600,
    },
    subtitle1: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 500,
    },
    subtitle2: {
      fontFamily: "'JetBrains Mono', monospace",
      fontWeight: 500,
      fontSize: "0.75rem",
      textTransform: "uppercase",
      letterSpacing: "0.1em",
    },
    body1: {
      fontFamily: "'DM Sans', sans-serif",
      lineHeight: 1.7,
    },
    body2: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.875rem",
      lineHeight: 1.7,
    },
    button: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 600,
      textTransform: "none",
    },
    caption: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.6875rem",
    },
    overline: {
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.625rem",
      fontWeight: 500,
      letterSpacing: "0.1em",
    },
  },

  // ── Shape ──
  shape: {
    borderRadius: 12,
  },

  // ── Transitions ──
  transitions: {
    duration: {
      shortest: 150,
      shorter: 200,
      short: 250,
      standard: 300,
      complex: 375,
    },
    easing: {
      easeOut: "cubic-bezier(0.4, 0, 0.2, 1)",
      sharp: "cubic-bezier(0.4, 0, 0.6, 1)",
    },
  },

  // ── Shadows ──
  shadows: [
    "none",
    "0 1px 3px rgba(0,0,0,0.04)",
    "0 2px 8px rgba(0,0,0,0.06)",
    "0 4px 16px rgba(88,102,67,0.06)",
    "0 8px 24px rgba(88,102,67,0.08)",
    "0 12px 40px rgba(0,0,0,0.1)",
    "0 16px 48px rgba(88,102,67,0.12)",
    ...Array(18).fill("0 16px 48px rgba(0,0,0,0.12)"),
  ],

  // ── Component Overrides ──
  components: {
    // ── Baseline ──
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarWidth: "thin",
          scrollbarColor: `${accent} transparent`,
          overflowX: "hidden",
        },
        "*, *::before, *::after": {
          boxSizing: "border-box",
        },
        "::selection": {
          backgroundColor: accent,
          color: "#fff",
        },
      },
    },

    // ── Button ──
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        disableRipple: false,
      },
      styleOverrides: {
        root: {
          borderRadius: "10px",
          padding: "10px 24px",
          fontSize: "13px",
          fontWeight: 600,
          boxShadow: "none",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            boxShadow: "none",
            transform: "translateY(-1px)",
          },
        },
        contained: {
          "&:hover": {
            backgroundColor: accentLight,
          },
        },
        outlined: {
          borderWidth: "1.5px",
          "&:hover": {
            borderWidth: "1.5px",
            backgroundColor: accent,
            color: "#fff",
          },
        },
        text: {
          "&:hover": {
            backgroundColor: accentBg,
          },
        },
      },
    },

    // ── IconButton ──
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: "10px",
          transition: "all 0.25s ease",
          "&:hover": {
            backgroundColor: accentBg,
            color: accent,
          },
        },
      },
    },

    // ── Chip ──
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "11px",
          fontWeight: 500,
          height: "auto",
          borderRadius: "6px",
          padding: "2px 0",
          transition: "all 0.2s ease",
        },
        filled: {
          backgroundColor: accentBg,
          color: accent,
          border: `1px solid ${accentBorder}`,
          "&:hover": {
            backgroundColor: accentBorder,
          },
        },
        outlined: {
          borderColor: "#E5E7EB",
          color: "#6B7280",
          "&:hover": {
            borderColor: accent,
            color: accent,
          },
        },
      },
    },

    // ── Paper ──
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: "none",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        },
        outlined: {
          borderColor: "#E5E7EB",
          "&:hover": {
            borderColor: `rgba(88,102,67,0.2)`,
            boxShadow: "0 4px 16px rgba(88,102,67,0.06)",
          },
        },
      },
    },

    // ── Card ──
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: "16px",
          boxShadow: "none",
          border: "1px solid #E5E7EB",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            borderColor: `rgba(88,102,67,0.2)`,
            boxShadow: "0 4px 16px rgba(88,102,67,0.06)",
          },
        },
      },
    },

    // ── Drawer (mobile nav) ──
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
          backgroundColor: "#fff",
          boxShadow: "-8px 0 30px rgba(0,0,0,0.1)",
        },
      },
    },

    // ── Tabs ──
    MuiTab: {
      styleOverrides: {
        root: {
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 500,
          fontSize: "13px",
          textTransform: "none",
          minHeight: "40px",
          padding: "8px 16px",
          borderRadius: "8px",
          transition: "all 0.2s ease",
          "&.Mui-selected": {
            color: accent,
            fontWeight: 600,
            backgroundColor: accentBg,
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: "40px",
        },
        indicator: {
          backgroundColor: accent,
          height: "2px",
          borderRadius: "2px",
        },
        flexContainer: {
          gap: "4px",
        },
      },
    },

    // ── Accordion ──
    MuiAccordion: {
      defaultProps: {
        disableGutters: true,
      },
      styleOverrides: {
        root: {
          borderRadius: "14px !important",
          border: "1px solid #E5E7EB",
          boxShadow: "none",
          backgroundColor: "#FAFAFA",
          transition: "all 0.3s ease",
          "&:before": {
            display: "none",
          },
          "&.Mui-expanded": {
            margin: 0,
            borderColor: `rgba(88,102,67,0.2)`,
            backgroundColor: "#fff",
          },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          padding: "8px 20px",
          minHeight: "56px",
          "&.Mui-expanded": {
            minHeight: "56px",
          },
        },
        content: {
          margin: "8px 0",
          "&.Mui-expanded": {
            margin: "8px 0",
          },
        },
        expandIconWrapper: {
          color: "#9CA3AF",
          transition: "transform 0.3s ease",
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          padding: "0 20px 18px",
        },
      },
    },

    // ── Timeline (MUI Lab) ──
    MuiTimelineItem: {
      styleOverrides: {
        root: {
          "&:before": {
            flex: 0,
            padding: 0,
          },
        },
      },
    },
    MuiTimelineDot: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          margin: "4px 0",
        },
        filled: {
          backgroundColor: accent,
        },
        outlined: {
          borderColor: accentBorder,
          backgroundColor: accentBg,
        },
      },
    },
    MuiTimelineConnector: {
      styleOverrides: {
        root: {
          backgroundColor: "#E5E7EB",
          width: "1.5px",
        },
      },
    },

    // ── LinearProgress ──
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 4,
          borderRadius: 2,
          backgroundColor: "rgba(88,102,67,0.1)",
        },
        bar: {
          borderRadius: 2,
          backgroundColor: accent,
        },
      },
    },

    // ── Tooltip ──
    MuiTooltip: {
      defaultProps: {
        arrow: true,
        enterDelay: 400,
      },
      styleOverrides: {
        tooltip: {
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "11px",
          backgroundColor: dark,
          borderRadius: "8px",
          padding: "8px 12px",
          border: `1px solid ${darkBorder}`,
        },
        arrow: {
          color: dark,
        },
      },
    },

    // ── Avatar ──
    MuiAvatar: {
      styleOverrides: {
        root: {
          border: "3px solid #fff",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        },
      },
    },

    // ── Divider ──
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: "#E5E7EB",
        },
      },
    },

    // ── Alert ──
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          fontFamily: "'DM Sans', sans-serif",
        },
        standardSuccess: {
          backgroundColor: accentBg,
          color: accent,
          border: `1px solid ${accentBorder}`,
        },
      },
    },

    // ── Stepper ──
    MuiStepIcon: {
      styleOverrides: {
        root: {
          color: "#E5E7EB",
          "&.Mui-active": {
            color: accent,
          },
          "&.Mui-completed": {
            color: accent,
          },
        },
      },
    },
  },
});

export default muiTheme;
export { accent, accentLight, accentDark, accentBg, accentBorder, dark, darkCard, darkBorder };