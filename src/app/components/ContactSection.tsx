"use client";

import { motion } from "framer-motion";
import { useState, FormEvent } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function ContactSection() {
  const email = "ayancoder8@gmail.com";
  const phone = "03133523106";

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const { error } = await supabase
        .from("messages")
        .insert([{
          name: formData.name,
          email: formData.email,
          message: formData.message,
          source: "contact"
        }]);

      if (error) throw error;

      // Unobtrusively trigger email notification
      fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          source: "contact"
        })
      }).catch(err => console.error("Email notification failed to send:", err));

      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
      
      // Clear success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" style={{ padding: "6rem 2rem", position: "relative" }}>
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "800px",
          background: "radial-gradient(circle, rgba(0,242,255,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          position: "relative",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "4rem",
          alignItems: "flex-start",
        }}
      >
        {/* Left Side: Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Availability Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.4rem 1rem",
              background: "rgba(111,255,176,0.1)",
              border: "1px solid rgba(111,255,176,0.3)",
              borderRadius: "100px",
              marginBottom: "2rem",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#6fffb0",
                boxShadow: "0 0 10px #6fffb0",
              }}
            />
            <span
              style={{
                color: "#6fffb0",
                fontSize: "0.85rem",
                fontWeight: 600,
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              Available for Freelance
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
            Let's Build Something{" "}
            <span style={{ color: "var(--accent)", textShadow: "0 0 20px var(--glow)" }}>
              Amazing.
            </span>
          </h2>

          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: "1.1rem",
              lineHeight: 1.8,
              marginBottom: "3rem",
              maxWidth: "400px",
            }}
          >
            Ready to take your digital presence to the next level? Drop me a message and let's discuss your project.
          </p>

          {/* Contact Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                }}
              >
                📧
              </div>
              <div>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", marginBottom: "0.2rem" }}>Email</p>
                <a
                  href={`mailto:${email}`}
                  style={{ color: "#fff", textDecoration: "none", fontWeight: 600, fontSize: "1.05rem", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
                >
                  {email}
                </a>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                }}
              >
                📱
              </div>
              <div>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", marginBottom: "0.2rem" }}>WhatsApp / Phone</p>
                <a
                  href={`https://wa.me/${phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#fff", textDecoration: "none", fontWeight: 600, fontSize: "1.05rem", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
                >
                  {phone}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            background: "#0d0d0d",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "1.5rem",
            padding: "2.5rem",
            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
          }}
        >
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            {submitStatus === "success" && (
              <div style={{ padding: "1rem", background: "rgba(111,255,176,0.1)", border: "1px solid rgba(111,255,176,0.3)", borderRadius: "8px", color: "#6fffb0", textAlign: "center" }}>
                Message sent successfully! I'll get back to you soon.
              </div>
            )}
            {submitStatus === "error" && (
              <div style={{ padding: "1rem", background: "rgba(255,50,50,0.1)", border: "1px solid rgba(255,50,50,0.3)", borderRadius: "8px", color: "#ff6b6b", textAlign: "center" }}>
                There was an error sending your message. Please try again.
              </div>
            )}

            <div>
              <label htmlFor="name" style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="John Doe"
                style={{
                  width: "100%",
                  padding: "1rem",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "1rem",
                  outline: "none",
                  transition: "border-color 0.3s, background 0.3s",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.background = "rgba(0,242,255,0.05)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                }}
              />
            </div>

            <div>
              <label htmlFor="email" style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="john@example.com"
                style={{
                  width: "100%",
                  padding: "1rem",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "1rem",
                  outline: "none",
                  transition: "border-color 0.3s, background 0.3s",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.background = "rgba(0,242,255,0.05)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                }}
              />
            </div>

            <div>
              <label htmlFor="message" style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                Message
              </label>
              <textarea
                id="message"
                required
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Tell me about your project..."
                rows={5}
                style={{
                  width: "100%",
                  padding: "1rem",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "1rem",
                  outline: "none",
                  resize: "vertical",
                  transition: "border-color 0.3s, background 0.3s",
                  fontFamily: "inherit",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.background = "rgba(0,242,255,0.05)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                }}
              />
            </div>

            <motion.button
              whileHover={!isSubmitting ? { scale: 1.02, boxShadow: "0 0 20px var(--glow)" } : {}}
              whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              type="submit"
              disabled={isSubmitting}
              style={{
                width: "100%",
                padding: "1.2rem",
                background: "var(--accent)",
                color: "#000",
                border: "none",
                borderRadius: "8px",
                fontWeight: 800,
                fontSize: "1.05rem",
                cursor: isSubmitting ? "wait" : "pointer",
                marginTop: "0.5rem",
                opacity: isSubmitting ? 0.7 : 1,
              }}
            >
              {isSubmitting ? "Sending..." : "Send Message 🚀"}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
