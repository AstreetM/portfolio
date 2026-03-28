import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import CardDetail from "./CardDetail";

export default function AccordionCard({ item, icon: Icon, isOpen, onToggle }) {
  const iconBg = item.current ? "#586643" : Icon.displayName === "GraduationCap" || Icon.name === "GraduationCap" ? "#f4f6f0" : "#fff";
  const iconBorder = item.current ? "none" : "#f4f6f0" === iconBg ? "1px solid #cdd7bc" : "1px solid #E5E7EB";
  const iconColor = item.current ? "#fff" : "#f4f6f0" === iconBg ? "#586643" : "#9CA3AF";

  return (
    <div
      style={{
        borderRadius: "14px",
        border: `1px solid ${isOpen ? "rgba(88,102,67,0.2)" : "#E5E7EB"}`,
        backgroundColor: isOpen ? "#fff" : "#FAFAFA",
        transition: "all 0.3s",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        if (window.innerWidth >= 768) {
          e.currentTarget.style.backgroundColor = "#fff";
          e.currentTarget.style.borderColor = "rgba(88,102,67,0.2)";
          e.currentTarget.style.boxShadow = "0 4px 16px rgba(88,102,67,0.05)";
        }
      }}
      onMouseLeave={(e) => {
        if (window.innerWidth >= 768) {
          e.currentTarget.style.backgroundColor = isOpen ? "#fff" : "#FAFAFA";
          e.currentTarget.style.borderColor = isOpen ? "rgba(88,102,67,0.2)" : "#E5E7EB";
          e.currentTarget.style.boxShadow = "none";
        }
      }}
    >
      {/* Header */}
      <button
        onClick={onToggle}
        className="md:cursor-default w-full"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          padding: "20px 24px",
          background: "none",
          border: "none",
          textAlign: "left",
          width: "100%",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            backgroundColor: iconBg,
            border: iconBorder,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: iconColor,
            flexShrink: 0,
            boxShadow: item.current ? "0 4px 12px rgba(88,102,67,0.2)" : "none",
          }}
        >
          <Icon size={18} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#1A1A1A", lineHeight: 1.3 }}>
              {item.title}
            </h3>
            {item.current && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "2px 10px",
                  borderRadius: "20px",
                  backgroundColor: "#586643",
                  color: "#fff",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  fontWeight: 600,
                }}
              >
                <span
                  style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#fff" }}
                  className="animate-pulse"
                />
                En cours
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0" style={{ marginTop: "4px" }}>
            <span style={{ fontSize: "0.82rem", color: "#586643", fontWeight: 500 }}>{item.organization}</span>
            <span style={{ color: "#D1D5DB" }}>·</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#9CA3AF" }}>
              {item.period}
            </span>
          </div>
        </div>

        {/* Chevron — mobile only */}
        <div className="md:hidden" style={{ flexShrink: 0 }}>
          <ChevronDown
            size={18}
            style={{
              color: "#9CA3AF",
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.3s",
            }}
          />
        </div>
      </button>

      {/* Detail — desktop: always visible */}
      <div className="hidden md:block" style={{ padding: "0 24px 20px 78px" }}>
        <CardDetail item={item} />
      </div>

      {/* Detail — mobile: animated accordion */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ padding: "0 24px 20px 24px" }}>
              <CardDetail item={item} showLocation />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
