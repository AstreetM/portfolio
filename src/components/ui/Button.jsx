const variantStyles = {
  primary: {
    base: {
      backgroundColor: "#586643",
      color: "#fff",
      border: "none",
    },
    hover: {
      backgroundColor: "#6B7D52",
      boxShadow: "0 4px 14px rgba(88,102,67,0.25)",
      transform: "translateY(-1px)",
    },
  },
  secondary: {
    base: {
      backgroundColor: "transparent",
      color: "#586643",
      border: "1.5px solid #586643",
    },
    hover: {
      backgroundColor: "#586643",
      color: "#fff",
      transform: "translateY(-1px)",
    },
  },
  ghost: {
    base: {
      backgroundColor: "transparent",
      color: "#6B7280",
      border: "none",
    },
    hover: {
      backgroundColor: "#f4f6f0",
      color: "#586643",
    },
  },
  dark: {
    base: {
      backgroundColor: "#fff",
      color: "#1A1A1A",
      border: "none",
    },
    hover: {
      backgroundColor: "#f4f6f0",
      boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
      transform: "translateY(-1px)",
    },
  },
};

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  icon: Icon,
  ...props
}) {
  const vs = variantStyles[variant] || variantStyles.primary;

  const baseStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px 24px",
    borderRadius: "10px",
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 600,
    fontSize: "13px",
    cursor: "pointer",
    transition: "all 0.3s",
    textDecoration: "none",
    ...vs.base,
  };

  const handleMouseEnter = (e) => {
    Object.entries(vs.hover).forEach(([key, value]) => {
      e.currentTarget.style[key] = value;
    });
  };

  const handleMouseLeave = (e) => {
    Object.entries(vs.base).forEach(([key, value]) => {
      e.currentTarget.style[key] = value;
    });
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.transform = "translateY(0)";
  };

  if (href) {
    return (
      <a
        href={href}
        style={baseStyle}
        className={className}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {Icon && <Icon size={16} />}
        {children}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      style={baseStyle}
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}
