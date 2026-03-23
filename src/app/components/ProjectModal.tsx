"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "../data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.85)",
              backdropFilter: "blur(8px)",
              zIndex: 50000,
            }}
          />

          {/* Modal Panel */}
          <motion.div
            key="modal"
            data-lenis-prevent
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 250 }}
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              height: "92vh",
              background: "#0a0a0a",
              borderTop: "1px solid rgba(0,242,255,0.2)",
              borderRadius: "1.5rem 1.5rem 0 0",
              zIndex: 50001,
              overflowY: "auto",
            }}
          >
            {/* Top gradient strip matching project color */}
            <div
              style={{
                height: "4px",
                background: project.gradient,
                borderRadius: "1.5rem 1.5rem 0 0",
              }}
            />

            <div style={{ padding: "2.5rem", maxWidth: "860px", margin: "0 auto" }}>
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "2.5rem",
                }}
              >
                <div>
                  <p
                    style={{
                      fontSize: "0.75rem",
                      letterSpacing: "3px",
                      color: "var(--accent)",
                      textTransform: "uppercase",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {project.category}
                  </p>
                  <h2
                    style={{
                      fontSize: "clamp(1.8rem, 4vw, 3rem)",
                      fontWeight: 800,
                      color: "#fff",
                      lineHeight: 1.1,
                    }}
                  >
                    {project.title}
                  </h2>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.5rem",
                      marginTop: "1rem",
                    }}
                  >
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: "0.3rem 0.8rem",
                          borderRadius: "100px",
                          fontSize: "0.75rem",
                          background: "rgba(0,242,255,0.1)",
                          color: "var(--accent)",
                          border: "1px solid rgba(0,242,255,0.3)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Close button */}
                <button
                  onClick={onClose}
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.2)",
                    background: "transparent",
                    color: "#fff",
                    fontSize: "1.2rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Hero Image (if available) */}
              {project.image && (
                <div
                  style={{
                    width: "100%",
                    height: "400px",
                    borderRadius: "1rem",
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.1)",
                    marginBottom: "2.5rem",
                    position: "relative",
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
                    }}
                  />
                </div>
              )}

              {/* Case Study Sections */}
              <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                {/* Problem */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                  style={{
                    background: "rgba(255,50,50,0.06)",
                    border: "1px solid rgba(255,50,50,0.2)",
                    borderRadius: "1rem",
                    padding: "1.5rem 2rem",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "0.75rem",
                      letterSpacing: "3px",
                      textTransform: "uppercase",
                      color: "#ff6b6b",
                      marginBottom: "0.75rem",
                    }}
                  >
                    ⚠ The Problem
                  </h3>
                  <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.8, fontSize: "1.05rem" }}>
                    {project.problem}
                  </p>
                </motion.div>

                {/* Solution */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                  style={{
                    background: "rgba(0,242,255,0.05)",
                    border: "1px solid rgba(0,242,255,0.2)",
                    borderRadius: "1rem",
                    padding: "1.5rem 2rem",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "0.75rem",
                      letterSpacing: "3px",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    ⚡ The Solution
                  </h3>
                  <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.8, fontSize: "1.05rem" }}>
                    {project.solution}
                  </p>
                </motion.div>

                {/* Results */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  style={{
                    background: "rgba(100,255,120,0.05)",
                    border: "1px solid rgba(100,255,120,0.2)",
                    borderRadius: "1rem",
                    padding: "1.5rem 2rem",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "0.75rem",
                      letterSpacing: "3px",
                      textTransform: "uppercase",
                      color: "#6fffb0",
                      marginBottom: "1rem",
                    }}
                  >
                    🚀 Results Achieved
                  </h3>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                      gap: "0.75rem",
                    }}
                  >
                    {project.results.map((result, i) => (
                      <li
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.6rem",
                          color: "rgba(255,255,255,0.85)",
                          lineHeight: 1.5,
                          fontSize: "0.95rem",
                        }}
                      >
                        <span style={{ color: "#6fffb0", marginTop: "2px" }}>✓</span>
                        {result}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Extended Gallery Images */}
              {project.gallery && project.gallery.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.6 }}
                  style={{
                    marginTop: "4rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2rem",
                    borderTop: "1px solid rgba(255,255,255,0.1)",
                    paddingTop: "4rem",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "clamp(1.5rem, 3vw, 2rem)",
                      fontWeight: 700,
                      color: "#fff",
                      marginBottom: "1rem",
                      textAlign: "center",
                    }}
                  >
                    Project Details
                  </h3>
                  
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                      gap: "2rem",
                    }}
                  >
                    {project.gallery.map((img, idx) => (
                      <div
                        key={idx}
                        style={{
                          width: "100%",
                          borderRadius: "1rem",
                          overflow: "hidden",
                          border: "1px solid rgba(255,255,255,0.1)",
                          background: "rgba(255,255,255,0.02)",
                        }}
                      >
                        <img
                          src={img}
                          alt={`${project.title} screenshot ${idx + 1}`}
                          style={{
                            width: "100%",
                            height: "auto",
                            display: "block",
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
