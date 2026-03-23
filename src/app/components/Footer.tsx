"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "GitHub", url: "https://github.com", icon: "🐙" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "💼" },
    { name: "Twitter", url: "https://twitter.com", icon: "🐦" },
    { name: "Dribbble", url: "https://dribbble.com", icon: "🎨" },
  ];

  const navLinks = [
    { name: "Home", href: "#top" },
    { name: "Projects", href: "#projects" },
    { name: "Why Me", href: "#whyme" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer
      style={{
        position: "relative",
        background: "#050505",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "6rem 2rem 2rem 2rem",
        overflow: "hidden",
      }}
    >
      {/* Top Glowing Accent Line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "30%",
          height: "1px",
          background: "linear-gradient(90deg, transparent, var(--accent), transparent)",
          boxShadow: "0 0 20px 2px var(--glow)",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "4rem",
          marginBottom: "4rem",
        }}
      >
        {/* Brand Column */}
        <div>
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              color: "#fff",
              marginBottom: "1rem",
              letterSpacing: "-0.5px",
            }}
          >
            Ayan<span style={{ color: "var(--accent)" }}>.</span>
          </h3>
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.6,
              fontSize: "0.95rem",
              maxWidth: "280px",
              marginBottom: "2rem",
            }}
          >
            I don't just build websites — I build premium digital experiences that drive results and leave a lasting impression.
          </p>

          <div style={{ display: "flex", gap: "1rem" }}>
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: "var(--accent)" }}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  textDecoration: "none",
                  fontSize: "1.2rem",
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
                title={link.name}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4
            style={{
              color: "#fff",
              fontWeight: 600,
              fontSize: "1.1rem",
              marginBottom: "1.5rem",
            }}
          >
            Quick Links
          </h4>
          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    fontSize: "0.95rem",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                  onClick={(e) => {
                    // Quick smooth scroll hack for anchor links if lenis doesn't catch them
                    if (link.href.startsWith("#")) {
                      e.preventDefault();
                      const el = document.getElementById(link.href.substring(1));
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Snippet */}
        <div>
          <h4
            style={{
              color: "#fff",
              fontWeight: 600,
              fontSize: "1.1rem",
              marginBottom: "1.5rem",
            }}
          >
            Get In Touch
          </h4>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.95rem", marginBottom: "1rem" }}>
            Ready to start your next project? Let's chat.
          </p>
          <a
            href="mailto:ayancoder8@gmail.com"
            style={{
              color: "var(--accent)",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "1.1rem",
            }}
          >
            ayancoder8@gmail.com
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          paddingTop: "2rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
          textAlign: "center",
        }}
      >
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem" }}>
          © {currentYear} Ayan. All rights reserved.
        </p>
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", letterSpacing: "1px" }}>
          CRAFTED WITH PASSION 🔥
        </p>
      </div>
    </footer>
  );
}
