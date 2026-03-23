"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  source: string;
  is_read: boolean;
  created_at: string;
};

export default function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Auth State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  // Data State
  const [messages, setMessages] = useState<Message[]>([]);
  const [filter, setFilter] = useState<"all" | "contact" | "chat">("all");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchMessages();
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchMessages();
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setMessages([]);
  };

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) console.error("Error fetching messages:", error);
    else setMessages(data || []);
  };

  const markAsRead = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from("messages")
      .update({ is_read: !currentStatus })
      .eq("id", id);
    
    if (!error) fetchMessages();
  };

  const deleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    const { error } = await supabase.from("messages").delete().eq("id", id);
    if (!error) fetchMessages();
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#050505", color: "#fff" }}>
        Loading Admin...
      </div>
    );
  }

  // --- LOGIN SCREEN ---
  if (!session) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#050505" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: "#0d0d0d",
            padding: "3rem",
            borderRadius: "1.5rem",
            border: "1px solid rgba(255,255,255,0.1)",
            width: "100%",
            maxWidth: "400px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
          }}
        >
          <h2 style={{ color: "#fff", marginBottom: "2rem", textAlign: "center", fontSize: "1.8rem", fontWeight: 800 }}>Admin Login</h2>
          {authError && (
            <div style={{ background: "rgba(255,50,50,0.1)", color: "#ff6b6b", padding: "1rem", borderRadius: "8px", marginBottom: "1.5rem", fontSize: "0.9rem", textAlign: "center" }}>
              {authError}
            </div>
          )}
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                padding: "1rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "#fff",
                outline: "none",
              }}
            />
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                padding: "1rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "#fff",
                outline: "none",
              }}
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              style={{
                padding: "1rem",
                background: "var(--accent)",
                color: "#000",
                fontWeight: 800,
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                marginTop: "1rem",
              }}
            >
              Sign In
            </motion.button>
          </form>
        </motion.div>
      </div>
    );
  }

  // --- DASHBOARD SCREEN ---
  const displayedMessages = messages.filter(m => filter === "all" ? true : m.source === filter);

  return (
    <div style={{ minHeight: "100vh", background: "#050505", color: "#fff", padding: "4rem 2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "2rem" }}>
          <div>
            <h1 style={{ fontSize: "2.5rem", fontWeight: 800, margin: 0 }}>Command Center</h1>
            <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "0.5rem" }}>Manage your incoming leads and chats securely.</p>
          </div>
          <button
            onClick={handleLogout}
            style={{
              padding: "0.8rem 1.5rem",
              background: "transparent",
              color: "#ff6b6b",
              border: "1px solid rgba(255,107,107,0.3)",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Logout
          </button>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
          {["all", "contact", "chat"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              style={{
                padding: "0.6rem 1.5rem",
                background: filter === f ? "var(--accent)" : "rgba(255,255,255,0.05)",
                color: filter === f ? "#000" : "#fff",
                border: "none",
                borderRadius: "100px",
                fontWeight: 600,
                cursor: "pointer",
                textTransform: "capitalize",
                transition: "all 0.2s",
              }}
            >
              {f} ({f === "all" ? messages.length : messages.filter(m => m.source === f).length})
            </button>
          ))}
        </div>

        {/* Messages Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "1.5rem" }}>
          <AnimatePresence>
            {displayedMessages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                layout
                style={{
                  background: msg.is_read ? "rgba(255,255,255,0.02)" : "rgba(0,242,255,0.05)",
                  border: `1px solid ${msg.is_read ? "rgba(255,255,255,0.05)" : "rgba(0,242,255,0.2)"}`,
                  borderRadius: "1rem",
                  padding: "1.5rem",
                  position: "relative",
                }}
              >
                {/* Source Badge */}
                <div style={{ position: "absolute", top: "1rem", right: "1rem", padding: "0.3rem 0.8rem", background: "rgba(255,255,255,0.1)", borderRadius: "100px", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px" }}>
                  {msg.source}
                </div>

                <div style={{ marginBottom: "1rem", paddingRight: "4rem" }}>
                  <h3 style={{ margin: "0 0 0.2rem 0", fontSize: "1.2rem", fontWeight: 700 }}>{msg.name || "Anonymous"}</h3>
                  <a href={`mailto:${msg.email}`} style={{ color: "var(--accent)", textDecoration: "none", fontSize: "0.9rem" }}>{msg.email}</a>
                </div>

                <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.6, fontSize: "0.95rem", padding: "1rem", background: "rgba(0,0,0,0.3)", borderRadius: "8px", marginBottom: "1.5rem", whiteSpace: "pre-wrap" }}>
                  {msg.message}
                </p>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1rem" }}>
                  <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.8rem" }}>
                    {new Date(msg.created_at).toLocaleDateString()} at {new Date(msg.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      onClick={() => markAsRead(msg.id, msg.is_read)}
                      style={{
                        padding: "0.5rem",
                        background: msg.is_read ? "rgba(255,255,255,0.1)" : "var(--accent)",
                        color: msg.is_read ? "#fff" : "#000",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                      }}
                    >
                      {msg.is_read ? "Mark Unread" : "Mark Read"}
                    </button>
                    <button
                      onClick={() => deleteMessage(msg.id)}
                      style={{
                        padding: "0.5rem 0.8rem",
                        background: "rgba(255,50,50,0.1)",
                        color: "#ff6b6b",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                      }}
                    >
                      🗑
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {displayedMessages.length === 0 && (
              <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "4rem", color: "rgba(255,255,255,0.4)" }}>
                No messages found.
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
