export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#E5EAF2] transition-colors duration-200 dark:bg-[#0B0D12]"
    >
      <div className="bg-studio-grid absolute inset-0" />
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background:
            "radial-gradient(ellipse 65% 40% at 22% 0%, rgba(0, 87, 255, 0.06), transparent 70%), radial-gradient(ellipse 50% 35% at 85% 10%, rgba(0, 87, 255, 0.04), transparent 70%)"
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background:
            "radial-gradient(ellipse 65% 40% at 22% 0%, rgba(0, 87, 255, 0.14), transparent 70%), radial-gradient(ellipse 50% 35% at 85% 10%, rgba(56, 189, 248, 0.08), transparent 70%)"
        }}
      />
    </div>
  );
}
