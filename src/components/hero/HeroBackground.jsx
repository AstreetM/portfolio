import Box from "@mui/material/Box";
import useIsMobile from "../../hooks/useIsMobile";

export default function HeroBackground() {
  const isMobile = useIsMobile();

  return (
    <>
      {/* Grid pattern */}
      <Box
        className="grid-pattern"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      />

      {/* Gradient orb — top right */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          right: "-5%",
          width: isMobile ? "300px" : "500px",
          height: isMobile ? "300px" : "500px",
          borderRadius: "50%",
          backgroundColor: "rgba(88,102,67,0.06)",
          filter: "blur(80px)",
          zIndex: 0,
        }}
      />

      {/* Gradient orb — bottom left */}
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          left: "-5%",
          width: isMobile ? "250px" : "400px",
          height: isMobile ? "250px" : "400px",
          borderRadius: "50%",
          backgroundColor: "rgba(88,102,67,0.04)",
          filter: "blur(80px)",
          zIndex: 0,
        }}
      />

      {/* Diagonal accent line — desktop only */}
      {!isMobile && (
        <Box
          sx={{
            position: "absolute",
            top: "20%",
            right: "8%",
            width: "1px",
            height: "200px",
            backgroundColor: "rgba(88,102,67,0.12)",
            transform: "rotate(25deg)",
            zIndex: 0,
          }}
        />
      )}

      {/* Decorative circle outline — desktop only */}
      {!isMobile && (
        <Box
          sx={{
            position: "absolute",
            bottom: "15%",
            right: "12%",
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            border: "1px solid rgba(88,102,67,0.06)",
            zIndex: 0,
          }}
        />
      )}
    </>
  );
}