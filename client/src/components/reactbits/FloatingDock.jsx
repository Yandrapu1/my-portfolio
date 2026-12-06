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
      className={`relative flex items-center justify-center rounded-xl border transition-colors focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none ${
        isActive
          ? "border-indigo-400/55 bg-indigo-500/20 text-indigo-200"
          : "border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
      }`}
    >
      <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />

      {hovered && (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute -top-9 rounded-md border border-white/10 bg-[#0c0f16] px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap text-slate-100 shadow-lg"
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
        className="pointer-events-auto flex items-end gap-1.5 rounded-2xl border border-white/12 bg-[#0c0f16]/95 px-2.5 py-2 shadow-[0_20px_50px_rgba(0,0,0,0.8)] sm:gap-2 sm:px-3 sm:py-2.5"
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
