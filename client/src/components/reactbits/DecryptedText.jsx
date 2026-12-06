import { useEffect, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-";

export function DecryptedText({ text, className = "", speed = 26, revealOnHover = false }) {
  const [display, setDisplay] = useState(text);
  const [triggerCount, setTriggerCount] = useState(0);

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      iteration += 0.7;
      if (iteration >= text.length) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, triggerCount]);

  return (
    <span
      onMouseEnter={revealOnHover ? () => setTriggerCount((c) => c + 1) : undefined}
      className={className}
    >
      {display}
    </span>
  );
}
