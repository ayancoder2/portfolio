"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "../data/projects";
import ProjectModal from "./ProjectModal";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -80 : 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
      style={{ height: "100%" }}
    >
      <motion.div
        whileHover={{
          scale: 1.04,
          boxShadow: "0 0 40px rgba(0,242,255,0.25), 0 20px 60px rgba(0,0,0,0.5)",
        }}
        transition={{ duration: 0.3 }}
        onClick={() => {}}
        style={{
          height: "100%",
          borderRadius: "1.25rem",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.08)",
          background: "#0d0d0d",
          cursor: "pointer",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Gradient Banner or Image */}
        <div
          style={{
            background: project.gradient,
            height: "200px",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden", // Important so image doesn't bleed
          }}
        >
          {project.image && (
            <img
              src={project.image}
              alt={project.title}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                zIndex: 0,
              }}
            />
          )}

          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.4)", // Darker overlay for text legibility
              zIndex: 1,
            }}
          />
          <h2
            style={{
              position: "relative",
              zIndex: 2,
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              fontWeight: 800,
              color: "#fff",
              textAlign: "center",
              padding: "0 1.5rem",
              textShadow: "0 2px 20px rgba(0,0,0,0.8)",
            }}
          >
            {project.title}
          </h2>

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,242,255,0.2)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              fontSize: "1rem",
              fontWeight: 600,
              color: "#fff",
              zIndex: 3,
            }}
          >
            <span style={{ fontSize: "1.5rem" }}>🔍</span> View Case Study
          </motion.div>
        </div>

        {/* Card Body */}
        <div style={{ padding: "1.5rem", flex: 1 }}>
          <p
            style={{
              fontSize: "0.7rem",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "0.75rem",
            }}
          >
            {project.category}
          </p>
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.7,
              fontSize: "0.9rem",
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
            }}
          >
            {project.problem}
          </p>

          {/* Tags */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.4rem",
              marginTop: "1.25rem",
            }}
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "0.25rem 0.65rem",
                  borderRadius: "100px",
                  fontSize: "0.7rem",
                  background: "rgba(255,255,255,0.06)",
                  color: "rgba(255,255,255,0.6)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <section id="projects" style={{ padding: "6rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <p
            style={{
              fontSize: "0.75rem",
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "1rem",
            }}
          >
            Featured Work
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.1,
              marginBottom: "1rem",
            }}
          >
            Projects That{" "}
            <span style={{ color: "var(--accent)", textShadow: "0 0 20px var(--glow)" }}>
              Deliver Results
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.7 }}>
            Click any project to see the full case study — the problem, the solution, and the measurable impact.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "2rem",
          }}
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              style={{ height: "100%" }}
            >
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
