export default function Card({ children, className = "", hover = true }) {
  return (
    <div
      className={className}
      style={{
        backgroundColor: "#fff",
        borderRadius: "14px",
        border: "1px solid #E5E7EB",
        padding: "24px",
        transition: hover ? "all 0.3s" : "none",
        cursor: hover ? "default" : "auto",
      }}
      onMouseEnter={
        hover
          ? (e) => {
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(88,102,67,0.06)";
              e.currentTarget.style.borderColor = "rgba(88,102,67,0.2)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }
          : undefined
      }
      onMouseLeave={
        hover
          ? (e) => {
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.borderColor = "#E5E7EB";
              e.currentTarget.style.transform = "translateY(0)";
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}
