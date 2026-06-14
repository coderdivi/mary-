import { motion } from "motion/react";
import { FadeIn } from "./FadeIn";

const EASE = [0.25, 0.46, 0.45, 0.94];

export function CTA() {
  return (
    <section style={{
      padding: "8rem 4rem",
      background: "var(--ink)",
      position: "relative", overflow: "hidden",
      textAlign: "center",
    }}>
      {/* Warm glow */}
      <div style={{ position: "absolute", top: "-100px", right: "-100px", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,123,46,0.18) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-80px", left: "-80px", width: "350px", height: "350px", borderRadius: "50%", background: "rgba(201,123,46,0.06)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "660px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "1.5rem" }}>
            Ready to begin
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(2.4rem, 4.5vw, 4.2rem)",
            fontWeight: 400, lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: "#fff", marginBottom: "1.2rem",
          }}>
            Ready to Invest in<br />
            <em style={{ fontStyle: "italic", color: "rgba(201,123,46,0.9)" }}>Your Growth?</em>
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", lineHeight: 1.8, color: "rgba(255,255,255,0.5)", marginBottom: "2.5rem" }}>
            Book a free discovery call — no commitment, no pressure. Just an honest conversation about where you are and where you want to go.
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <motion.a
              href="#contact"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                background: "var(--accent)", color: "#fff",
                padding: "1rem 2.4rem",
                fontFamily: "var(--font-sans)", fontSize: "0.86rem", fontWeight: 500,
                textDecoration: "none", position: "relative", overflow: "hidden",
              }}
              whileHover={{ scale: 1.02, backgroundColor: "var(--accent-h)" }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <motion.span style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.12)", skewX: "-20deg" }} initial={{ x: "-100%" }} whileHover={{ x: "200%" }} transition={{ duration: 0.55, ease: EASE }} />
              <span style={{ position: "relative" }}>Book a Coaching Session</span>
              <span style={{ position: "relative", opacity: 0.6 }}>→</span>
            </motion.a>
            <motion.a
              href="#contact"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                border: "1.5px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.8)",
                padding: "1rem 2.4rem",
                fontFamily: "var(--font-sans)", fontSize: "0.86rem",
                textDecoration: "none",
              }}
              whileHover={{ borderColor: "rgba(201,123,46,0.6)", color: "rgba(201,123,46,0.9)", scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Let's Talk
            </motion.a>
          </div>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", color: "rgba(255,255,255,0.25)", marginTop: "1rem" }}>
            Free 30-minute call · No commitment needed
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
