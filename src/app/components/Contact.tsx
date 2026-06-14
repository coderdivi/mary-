import { useState } from "react";
import { motion } from "motion/react";
import { FadeIn } from "./FadeIn";

const EASE = [0.25, 0.46, 0.45, 0.94];

export function Contact() {
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" style={{ padding: "7rem 4rem", background: "var(--background)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "6rem", alignItems: "start" }}>
          <FadeIn>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.2rem" }}>
              <div style={{ height: "1px", width: 32, background: "var(--accent)" }} />
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--accent)" }}>Get In Touch</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 3vw, 2.8rem)", fontWeight: 400, lineHeight: 1.2, color: "var(--ink)", marginBottom: "1rem" }}>
              Let's start a <em style={{ fontStyle: "italic", color: "var(--accent)" }}>conversation.</em>
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.93rem", lineHeight: 1.82, color: "var(--muted)", marginBottom: "2.5rem" }}>
              Whether you're ready to book or just want to learn more — I'd love to hear from you. First call is always free.
            </p>
            {[
              { icon: "📧", label: "Email", value: "hello@deborahcoaches.com" },
              { icon: "📞", label: "Phone", value: "+234 000 000 0000" },
              { icon: "📍", label: "Location", value: "Lagos · Available Globally" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "1.2rem" }}>
                <motion.div style={{ width: 36, height: 36, borderRadius: "10px", background: "rgba(201,123,46,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.95rem", flexShrink: 0 }} whileHover={{ scale: 1.1, background: "rgba(201,123,46,0.15)" }} transition={{ duration: 0.2 }}>{item.icon}</motion.div>
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "0.2rem" }}>{item.label}</p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "var(--ink)" }}>{item.value}</p>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: "0.6rem", marginTop: "1.5rem" }}>
              {[{ l: "LI", n: "LinkedIn" }, { l: "IG", n: "Instagram" }, { l: "TW", n: "Twitter" }, { l: "YT", n: "YouTube" }].map(s => (
                <motion.a key={s.l} href="#" title={s.n} style={{ width: 36, height: 36, border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-sans)", fontSize: "0.7rem", fontWeight: 600, color: "var(--muted)", textDecoration: "none" }} whileHover={{ borderColor: "var(--accent)", color: "var(--accent)", y: -3 }} whileTap={{ scale: 0.95 }} transition={{ duration: 0.2 }}>{s.l}</motion.a>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15} direction="left">
            {submitted ? (
              <motion.div style={{ textAlign: "center", padding: "4rem 0" }} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }}>
                <motion.div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(201,123,46,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", margin: "0 auto 1.5rem" }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: 0.2, ease: [0.34,1.56,0.64,1] }}>✓</motion.div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", color: "var(--ink)", marginBottom: "0.5rem" }}>Message sent!</h3>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "var(--muted)" }}>I'll be in touch within 24 hours.</p>
              </motion.div>
            ) : (
              <form style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }} onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  {["First Name", "Last Name"].map(label => (
                    <div key={label} style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                      <label style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink)" }}>{label}</label>
                      <motion.input type="text" placeholder={label === "First Name" ? "Jane" : "Smith"} style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: "8px", padding: "0.72rem 1rem", fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "var(--ink)", outline: "none" }} animate={{ borderColor: focused === label ? "var(--accent)" : "var(--border)", boxShadow: focused === label ? "0 0 0 3px rgba(201,123,46,0.1)" : "none" }} onFocus={() => setFocused(label)} onBlur={() => setFocused(null)} transition={{ duration: 0.2 }} />
                    </div>
                  ))}
                </div>
                {[{ label: "Email", type: "email", ph: "jane@company.com" }, { label: "Phone", type: "tel", ph: "+1 234 567 8900" }].map(f => (
                  <div key={f.label} style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <label style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink)" }}>{f.label}</label>
                    <motion.input type={f.type} placeholder={f.ph} style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: "8px", padding: "0.72rem 1rem", fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "var(--ink)", outline: "none" }} animate={{ borderColor: focused === f.label ? "var(--accent)" : "var(--border)", boxShadow: focused === f.label ? "0 0 0 3px rgba(201,123,46,0.1)" : "none" }} onFocus={() => setFocused(f.label)} onBlur={() => setFocused(null)} transition={{ duration: 0.2 }} />
                  </div>
                ))}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink)" }}>I'm interested in</label>
                  <select style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: "8px", padding: "0.72rem 1rem", fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "var(--ink)", outline: "none" }}>
                    <option>Select a service...</option>
                    <option>1-on-1 Coaching</option>
                    <option>Group Workshop</option>
                    <option>Corporate Package</option>
                    <option>Executive Coaching</option>
                    <option>Just exploring</option>
                  </select>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink)" }}>Message</label>
                  <motion.textarea placeholder="Tell me a little about what you're hoping to achieve..." style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: "8px", padding: "0.72rem 1rem", fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "var(--ink)", outline: "none", minHeight: "120px", resize: "vertical" }} animate={{ borderColor: focused === "Message" ? "var(--accent)" : "var(--border)", boxShadow: focused === "Message" ? "0 0 0 3px rgba(201,123,46,0.1)" : "none" }} onFocus={() => setFocused("Message")} onBlur={() => setFocused(null)} transition={{ duration: 0.2 }} />
                </div>
                <motion.button type="submit" style={{ background: "var(--accent)", color: "#fff", border: "none", borderRadius: "8px", padding: "0.9rem 2rem", fontFamily: "var(--font-sans)", fontSize: "0.86rem", fontWeight: 500, cursor: "pointer", boxShadow: "0 6px 20px rgba(201,123,46,0.25)", position: "relative", overflow: "hidden" }} whileHover={{ scale: 1.01, y: -1 }} whileTap={{ scale: 0.99 }} transition={{ duration: 0.2 }}>
                  <motion.span style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.12)", skewX: "-20deg" }} initial={{ x: "-100%" }} whileHover={{ x: "200%" }} transition={{ duration: 0.55, ease: EASE }} />
                  <span style={{ position: "relative" }}>Send Message →</span>
                </motion.button>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
