export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F8F7F4]"
    >
      <div className="bg-studio-grid absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 40% at 22% 0%, rgba(0, 87, 255, 0.06), transparent 70%), radial-gradient(ellipse 50% 35% at 85% 10%, rgba(0, 87, 255, 0.04), transparent 70%)"
        }}
      />
    </div>
  );
}
