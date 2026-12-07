import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

function DockItem({ item, mouseX, activeId, onNavigate }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-110, 0, 110], [38, 52, 38]);
  const width = useSpring(widthSync, { mass: 0.15, stiffness: 220, damping: 16 });
  const isActive = activeId === item.id;
  const Icon = item.icon;

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => onNavigate(item.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ width, height: width }}
      aria-label={item.label}
      aria-current={isActive ? "page" : undefined}
      className={`relative flex items-center justify-center rounded-xl border transition-colors focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:outline-none ${
        isActive
          ? "border-[#0057FF]/35 bg-[#EBF1FF] text-[#0057FF]"
          : "border-[#E6E4DD] bg-[#F8F7F4] text-[#525866] hover:border-[#0057FF]/30 hover:bg-[#EBF1FF]/60 hover:text-[#111318]"
      }`}
    >
      <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />

      {hovered && (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute -top-9 rounded-md bg-[#111318] px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap text-white shadow-lg"
        >
          {item.label}
        </motion.span>
      )}
    </motion.button>
  );
}

export function FloatingDock({ items, activeId, onNavigate }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-5">
      <nav
        aria-label="Section quick navigation"
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex items-end gap-1.5 rounded-2xl border border-[#E6E4DD] bg-white/95 px-2.5 py-2 shadow-[0_12px_36px_rgba(17,19,24,0.12)] sm:gap-2 sm:px-3 sm:py-2.5"
      >
        {items.map((item) => (
          <DockItem
            key={item.id}
            item={item}
            mouseX={mouseX}
            activeId={activeId}
            onNavigate={onNavigate}
          />
        ))}
      </nav>
    </div>
  );
}
