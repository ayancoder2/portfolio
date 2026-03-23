"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Founder, StyleBoutique",
    avatar: "SJ",
    avatarColor: "#a78bfa",
    quote:
      "Working with this developer was a game-changer. Our new e-commerce site loaded 5x faster and our sales literally doubled in the first month. The attention to detail is unreal — every pixel is perfect.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "CEO, TechFlow Solutions",
    avatar: "MC",
    avatarColor: "#00f2ff",
    quote:
      "I've worked with many developers over the years, but this was a completely different experience. Fast delivery, zero excuses, and the final product exceeded our expectations. Highly recommended — without hesitation.",
    rating: 5,
  },
  {
    id: 3,
    name: "Amira Patel",
    role: "Marketing Director, LaunchPad",
    avatar: "AP",
    avatarColor: "#f093fb",
    quote:
      "Our bounce rate dropped from 72% to 28% after the redesign. The developer understood our business goals — not just the design brief — and that's what made all the difference. We saw ROI within weeks.",
    rating: 5,
  },
  {
    id: 4,
    name: "David Okafor",
    role: "Product Manager, NovaSaaS",
    avatar: "DO",
    avatarColor: "#6fffb0",
    quote:
      "Incredible communication throughout. I was updated daily and the project was delivered 3 days ahead of schedule. The code is clean, documented, and our in-house team loves working with it. Will definitely return for future projects.",
    rating: 5,
  },
  {
    id: 5,
    name: "Lena Müller",
    role: "Co-Founder, MindfulApp",
    avatar: "LM",
    avatarColor: "#f5a623",
    quote:
      "We had a tight launch deadline and I was nervous. Not only did we launch on time — the app was buttery smooth and our App Store reviews mentioned how 'beautiful' it felt. That's directly because of the design quality.",
    rating: 5,
  },
];

const StarRating = ({ count }: { count: number }) => (
  <div style={{ display: "flex", gap: "3px", marginBottom: "1.25rem" }}>
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} style={{ color: "#f5a623", fontSize: "1.1rem" }}>
        ★
      </span>
    ))}
  </div>
);

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const total = testimonials.length;

  const go = useCallback(
    (next: number, dir: "left" | "right") => {
      setDirection(dir);
      setCurrent(((next % total) + total) % total);
    },
    [total]
  );

  // Auto-play every 5s
  useEffect(() => {
    const timer = setInterval(() => go(current + 1, "right"), 5000);
    return () => clearInterval(timer);
  }, [current, go]);

  const slideVariants = {
    enter: (dir: "left" | "right") => ({
      x: dir === "right" ? 100 : -100,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: "left" | "right") => ({
      x: dir === "right" ? -100 : 100,
      opacity: 0,
    }),
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" style={{ padding: "6rem 2rem", position: "relative", overflow: "hidden" }}>
      {/* Background gradient orb */}
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          right: "-100px",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(0,242,255,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "860px", margin: "0 auto", position: "relative" }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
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
            Client Love
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.1,
            }}
          >
            Real Results.{" "}
            <span style={{ color: "var(--accent)", textShadow: "0 0 20px var(--glow)" }}>
              Real Clients.
            </span>
          </h2>
        </motion.div>

        {/* Testimonial Slider */}
        <div
          style={{
            position: "relative",
            minHeight: "300px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{
                width: "100%",
                background: "#0d0d0d",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "1.5rem",
                padding: "2.5rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Accent top border */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: `linear-gradient(90deg, transparent, ${t.avatarColor}, transparent)`,
                }}
              />

              {/* Giant quote mark */}
              <div
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "2rem",
                  fontSize: "8rem",
                  color: "rgba(255,255,255,0.03)",
                  fontFamily: "Georgia, serif",
                  lineHeight: 1,
                  userSelect: "none",
                }}
              >
                "
              </div>

              <StarRating count={t.rating} />

              <p
                style={{
                  fontSize: "clamp(1rem, 2vw, 1.2rem)",
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.8,
                  marginBottom: "2rem",
                  fontStyle: "italic",
                  position: "relative",
                }}
              >
                "{t.quote}"
              </p>

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: `${t.avatarColor}22`,
                    border: `2px solid ${t.avatarColor}66`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    color: t.avatarColor,
                    flexShrink: 0,
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p style={{ fontWeight: 700, color: "#fff", fontSize: "1rem" }}>{t.name}</p>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.85rem" }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "1.5rem",
            marginTop: "2rem",
          }}
        >
          {/* Prev */}
          <motion.button
            onClick={() => go(current - 1, "left")}
            whileHover={{ scale: 1.1, borderColor: "var(--accent)" }}
            whileTap={{ scale: 0.95 }}
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "transparent",
              color: "#fff",
              fontSize: "1.1rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "border-color 0.2s",
            }}
          >
            ←
          </motion.button>

          {/* Dot indicators */}
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {testimonials.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => go(i, i > current ? "right" : "left")}
                animate={{
                  width: i === current ? 28 : 8,
                  background: i === current ? "var(--accent)" : "rgba(255,255,255,0.2)",
                }}
                transition={{ duration: 0.3 }}
                style={{
                  height: "8px",
                  borderRadius: "100px",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              />
            ))}
          </div>

          {/* Next */}
          <motion.button
            onClick={() => go(current + 1, "right")}
            whileHover={{ scale: 1.1, borderColor: "var(--accent)" }}
            whileTap={{ scale: 0.95 }}
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "transparent",
              color: "#fff",
              fontSize: "1.1rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "border-color 0.2s",
            }}
          >
            →
          </motion.button>
        </div>
      </div>
    </section>
  );
}
