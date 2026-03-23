"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabaseClient";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"initial" | "chat" | "success">("initial");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Close on Escape or click outside handling can be added here if needed

  const handleStartChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setStep("chat");
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("messages").insert([
        {
          email,
          message,
          source: "chat",
        },
      ]);

      if (error) throw error;

      // Unobtrusively trigger email notification
      fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Chat User", email, message, source: "chat" })
      }).catch(err => console.error("Email notification failed to send:", err));

      setStep("success");
      setMessage("");
      
      // Auto close/reset after a few seconds
      setTimeout(() => {
        setIsOpen(false);
        setTimeout(() => setStep("initial"), 500); // Reset after close animation completely finishes
      }, 4000);
      
    } catch (err) {
      console.error("Failed to send chat message", err);
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div style={{ position: "fixed", bottom: "2rem", left: "2rem", zIndex: 50 }}>
        {/* Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "var(--accent)",
            boxShadow: "0 0 20px rgba(0,242,255,0.4)",
            border: "none",
            color: "#000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "1.5rem",
            position: "relative",
            zIndex: 51,
          }}
        >
          {isOpen ? "✕" : "💬"}
        </motion.button>

        {/* Chat Window Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20, originX: 0, originY: 1 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              style={{
                position: "absolute",
                bottom: "80px",
                left: 0,
                width: "350px",
                height: "450px",
                background: "#0a0a0a",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "1.5rem",
                boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                zIndex: 50,
              }}
            >
              <div
                style={{
                  padding: "1.5rem",
                  background: "rgba(255,255,255,0.03)",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#000",
                    fontWeight: "bold",
                    fontSize: "1.2rem",
                  }}
                >
                  A
                </div>
                <div>
                  <h3 style={{ margin: 0, color: "#fff", fontSize: "1rem" }}>Ayan</h3>
                  <p style={{ margin: 0, color: "rgba(111,255,176,0.8)", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#6fffb0", display: "inline-block" }}></span>
                    Online
                  </p>
                </div>
              </div>

              <div style={{ flex: 1, padding: "1.5rem", display: "flex", flexDirection: "column", overflowY: "auto" }}>
                <AnimatePresence mode="wait">
                  {step === "initial" && (
                    <motion.div
                      key="initial"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "center" }}
                    >
                      <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: "1.5rem", textAlign: "center", lineHeight: 1.6 }}>
                        Hello! 👋 Need help with a project or have a quick question? Enter your email to start chatting.
                      </p>
                      <form onSubmit={handleStartChat} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <input
                          type="email"
                          required
                          placeholder="Your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          style={{
                            padding: "1rem",
                            borderRadius: "8px",
                            border: "1px solid rgba(255,255,255,0.1)",
                            background: "rgba(255,255,255,0.03)",
                            color: "#fff",
                            outline: "none",
                          }}
                        />
                        <button
                          type="submit"
                          style={{
                            padding: "1rem",
                            background: "var(--accent)",
                            color: "#000",
                            border: "none",
                            borderRadius: "8px",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          Start Chat
                        </button>
                      </form>
                    </motion.div>
                  )}

                  {step === "chat" && (
                    <motion.div
                      key="chat"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}
                    >
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", marginBottom: "1rem" }}>
                        <div style={{ background: "rgba(255,255,255,0.05)", padding: "1rem", borderRadius: "12px 12px 12px 2px", alignSelf: "flex-start", maxWidth: "85%", color: "#fff", fontSize: "0.95rem" }}>
                          I usually reply within an hour. What's on your mind?
                        </div>
                      </div>
                      <form onSubmit={handleSendMessage} style={{ display: "flex", gap: "0.5rem" }}>
                        <input
                          type="text"
                          required
                          placeholder="Type your message..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          disabled={isSubmitting}
                          style={{
                            flex: 1,
                            padding: "0.8rem",
                            borderRadius: "8px",
                            border: "1px solid rgba(255,255,255,0.1)",
                            background: "rgba(255,255,255,0.03)",
                            color: "#fff",
                            outline: "none",
                          }}
                        />
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          style={{
                            width: "45px",
                            borderRadius: "8px",
                            background: "var(--accent)",
                            border: "none",
                            cursor: isSubmitting ? "wait" : "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#000",
                            fontSize: "1.2rem",
                            opacity: isSubmitting ? 0.7 : 1,
                          }}
                        >
                          ➤
                        </button>
                      </form>
                    </motion.div>
                  )}

                  {step === "success" && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "center", alignItems: "center", textAlign: "center" }}
                    >
                      <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
                      <h4 style={{ color: "#fff", marginBottom: "0.5rem", fontSize: "1.2rem" }}>Message Sent!</h4>
                      <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.95rem" }}>
                        Thanks for reaching out! I will review your message and email you at {email} as soon as possible.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
