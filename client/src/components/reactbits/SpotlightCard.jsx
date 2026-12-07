import { useRef, useState } from "react";

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(0, 87, 255, 0.055)"
}) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-2xl border border-[#E6E4DD] bg-white shadow-[0_1px_2px_rgba(17,19,24,0.04),0_8px_24px_rgba(17,19,24,0.03)] transition-all duration-300 hover:border-[#0057FF]/35 hover:shadow-[0_4px_12px_rgba(17,19,24,0.05),0_14px_30px_rgba(0,87,255,0.05)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(440px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 48%)`
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
