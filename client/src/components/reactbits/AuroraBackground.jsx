export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#06070b]"
    >
      <div className="bg-studio-grid absolute inset-0 opacity-80" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 42% at 20% 0%, rgba(99, 102, 241, 0.14), transparent 70%), radial-gradient(ellipse 52% 38% at 86% 14%, rgba(56, 189, 248, 0.09), transparent 70%)"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#06070b]/40 to-[#06070b]" />
    </div>
  );
}
