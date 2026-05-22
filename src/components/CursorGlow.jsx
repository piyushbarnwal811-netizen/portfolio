import { useEffect } from "react";

const CursorGlow = () => {
  useEffect(() => {
    const glow = document.createElement("div");
    glow.className = "pointer-events-none fixed z-[60] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-2xl";
    document.body.appendChild(glow);

    const move = (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    };

    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      document.body.removeChild(glow);
    };
  }, []);

  return null;
};

export default CursorGlow;
