"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const roles = ["Web Developer", "App Developer", "UI/UX Designer"];

export default function HeroSection() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000); // Change role every 3 seconds

    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      // Parallax effect: Content moves down slightly as we scroll away
      gsap.to(contentRef.current, {
        y: 150,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        textAlign: "center",
        padding: "2rem",
        position: "relative",
      }}
    >
      <div ref={contentRef} style={{ maxWidth: "900px", position: "relative", zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{
            marginBottom: "1.5rem",
          }}
        >
          <span
            style={{
              textTransform: "uppercase",
              letterSpacing: "4px",
              fontSize: "0.8rem",
              color: "var(--accent)",
              fontWeight: 600,
              textShadow: "0 0 10px var(--glow)",
            }}
          >
            Welcome to the future
          </span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: "1rem",
            color: "var(--foreground)",
            letterSpacing: "-0.02em",
          }}
        >
          I Don’t Just Build Websites —{" "}
          <span style={{ color: "var(--accent)", textShadow: "0 0 15px var(--glow)" }}>
            I Build Experiences
          </span>
        </motion.h1>

        <div style={{ height: "4rem", marginBottom: "2.5rem" }}>
          <AnimatePresence mode="wait">
            <motion.h2
              key={roles[currentRoleIndex]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                fontWeight: 400,
                color: "rgba(255, 255, 255, 0.8)",
                fontFamily: "monospace",
              }}
            >
              {roles[currentRoleIndex]}
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                style={{ color: "var(--accent)" }}
              >
                _
              </motion.span>
            </motion.h2>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          style={{
            display: "flex",
            gap: "1.5rem",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px var(--glow)" }}
            whileTap={{ scale: 0.95 }}
            className="neon-border"
            style={{
              padding: "1rem 2.5rem",
              background: "rgba(0, 242, 255, 0.1)",
              color: "white",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1.1rem",
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              border: "1px solid var(--accent)",
              textDecoration: "none",
              lineHeight: 1,
            }}
          >
            🔥 View My Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.9)" }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "1rem 2.5rem",
              background: "#ffffff",
              color: "black",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1.1rem",
              fontWeight: 700,
              border: "1px solid transparent",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              textDecoration: "none",
              lineHeight: 1,
            }}
          >
            💬 Let’s Talk
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
