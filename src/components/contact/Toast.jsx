import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Toast({ message, visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "fixed",
            bottom: "32px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "14px 24px",
            borderRadius: "12px",
            backgroundColor: "#0F1410",
            color: "#fff",
            boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
            border: "1px solid #2D332D",
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "#586643",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Check size={14} />
          </div>
          <div>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "13px", lineHeight: 1.2 }}>
              {message}
            </p>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#9CA3AF", marginTop: "2px" }}>
              Collé dans votre presse-papiers
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
