"use client";

import { motion } from "framer-motion";

const reasons = [
  {
    icon: "⚡",
    title: "Fast Delivery",
    headline: "Ship in days, not months.",
    description:
      "I run a tight, agile workflow. Most projects go from brief to live website in 1–2 weeks — without cutting corners on quality.",
    color: "#f5a623",
    glow: "rgba(245,166,35,0.25)",
  },
  {
    icon: "🎯",
    title: "Business-Focused",
    headline: "Code built to convert, not just impress.",
    description:
      "Every decision — layout, copy placement, CTA design — is driven by what gets you more leads, sign-ups, and sales. Pretty is a bonus.",
    color: "#ff6b6b",
    glow: "rgba(255,107,107,0.25)",
  },
  {
    icon: "📱",
    title: "Fully Responsive",
    headline: "Flawless on every screen.",
    description:
      "From a 4K monitor to a budget Android phone — your site looks and performs pixel-perfectly. 60%+ of your users are on mobile. I never forget that.",
    color: "#00f2ff",
    glow: "rgba(0,242,255,0.25)",
  },
  {
    icon: "🚀",
    title: "High Performance",
    headline: "Speed is a feature, not a bonus.",
    description:
      "100/100 Lighthouse scores, sub-second load times, and Core Web Vitals in the green. Faster sites rank higher and convert better. Period.",
    color: "#6fffb0",
    glow: "rgba(111,255,176,0.25)",
  },
  {
    icon: "🛡️",
    title: "Clean, Maintainable Code",
    headline: "Future-proof from day one.",
    description:
      "TypeScript, component architecture, and clear documentation mean you're never locked in. Hand it to any dev later — they'll thank me.",
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.25)",
  },
  {
    icon: "💬",
    title: "Clear Communication",
    headline: "No ghosting, no guessing.",
    description:
      "Daily updates, Loom walkthroughs, and honest timelines. You'll always know exactly where your project stands.",
    color: "#f093fb",
    glow: "rgba(240,147,251,0.25)",
  },
];

export default function WhyMeSection() {
  return (
    <section id="whyme" style={{ padding: "6rem 2rem", position: "relative" }}>
      {/* Background radial gradient corresponding to section */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "-10%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(111,255,176,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        {/* Header */}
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
            Why Work With Me
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.1,
              marginBottom: "1.25rem",
            }}
          >
            You Don't Just Need a Developer.{" "}
            <span
              style={{
                color: "var(--accent)",
                textShadow: "0 0 20px var(--glow)",
              }}
            >
              You Need a Partner.
            </span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.5)",
              maxWidth: "520px",
              margin: "0 auto",
              lineHeight: 1.8,
              fontSize: "1.05rem",
            }}
          >
            Here's what sets my work apart from the thousand other devs on the internet.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
              whileHover={{
                scale: 1.03,
                boxShadow: `0 0 40px ${reason.glow}`,
              }}
              style={{
                background: "#0d0d0d",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "1.25rem",
                padding: "2rem",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
                transition: "border-color 0.3s",
              }}
              onHoverStart={(e) => {
                (e.target as HTMLElement).style.borderColor = `${reason.color}44`;
              }}
              onHoverEnd={(e) => {
                (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
              }}
            >
              {/* Corner glow */}
              <div
                style={{
                  position: "absolute",
                  top: "-40px",
                  right: "-40px",
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${reason.glow} 0%, transparent 70%)`,
                  pointerEvents: "none",
                }}
              />

              {/* Icon */}
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: `${reason.color}18`,
                  border: `1px solid ${reason.color}44`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.6rem",
                  marginBottom: "1.25rem",
                }}
              >
                {reason.icon}
              </div>

              {/* Text */}
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "0.4rem",
                }}
              >
                {reason.title}
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: reason.color,
                  fontWeight: 600,
                  marginBottom: "0.75rem",
                  letterSpacing: "0.3px",
                }}
              >
                {reason.headline}
              </p>
              <p
                style={{
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.75,
                  fontSize: "0.92rem",
                }}
              >
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
