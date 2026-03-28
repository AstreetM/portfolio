export default function Section({
  children,
  id,
  className = "",
  dark = false,
}) {
  return (
    <section
      id={id}
      className={className}
      style={{
        padding: "100px 0",
        backgroundColor: dark ? "#0F1410" : "#FAFAFA",
        color: dark ? "#fff" : "#1A1A1A",
      }}
    >
      <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 32px" }}>
        {children}
      </div>
    </section>
  );
}
