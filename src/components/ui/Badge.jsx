const variantStyles = {
  default: {
    backgroundColor: "#f4f6f0",
    color: "#586643",
    border: "1px solid #cdd7bc",
  },
  outline: {
    backgroundColor: "transparent",
    color: "#6B7280",
    border: "1px solid #E5E7EB",
  },
  accent: {
    backgroundColor: "#586643",
    color: "#fff",
    border: "1px solid #586643",
  },
  dark: {
    backgroundColor: "#1A1F1A",
    color: "#e6ebdd",
    border: "1px solid #2D332D",
  },
};

export default function Badge({ children, variant = "default", className = "" }) {
  const styles = variantStyles[variant] || variantStyles.default;

  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "4px 10px",
        borderRadius: "6px",
        fontFamily: "'JetBrains Mono', monospace",
        fontWeight: 500,
        fontSize: "11px",
        ...styles,
      }}
    >
      {children}
    </span>
  );
}
