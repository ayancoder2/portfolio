"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const springConfig = { damping: 25, stiffness: 250 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);
  
  const trailConfig = { damping: 40, stiffness: 150 };
  const trailX = useSpring(0, trailConfig);
  const trailY = useSpring(0, trailConfig);

  useEffect(() => {
    cursorX.set(mousePosition.x - 8);
    cursorY.set(mousePosition.y - 8);
    trailX.set(mousePosition.x - 24);
    trailY.set(mousePosition.y - 24);
  }, [mousePosition, cursorX, cursorY, trailX, trailY]);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        window.getComputedStyle(target).cursor === "pointer"
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    return () => window.removeEventListener("mouseover", handleMouseOver);
  }, []);

  return (
    <>
      {/* Main Dot */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 16,
          height: 16,
          borderRadius: "50%",
          backgroundColor: "var(--accent)",
          pointerEvents: "none",
          zIndex: 100000,
          x: cursorX,
          y: cursorY,
          boxShadow: "0 0 10px var(--glow)",
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
        }}
      />
      {/* Trail Ring */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 48,
          height: 48,
          borderRadius: "50%",
          border: "1px solid var(--accent)",
          pointerEvents: "none",
          zIndex: 99999,
          x: trailX,
          y: trailY,
          opacity: 0.3,
        }}
        animate={{
          scale: isHovering ? 1.8 : 1,
          borderWidth: isHovering ? 2 : 1,
        }}
      />
    </>
  );
}
