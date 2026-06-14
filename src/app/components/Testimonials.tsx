import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FadeIn } from "./FadeIn";

const EASE = [0.25, 0.46, 0.45, 0.94];

const testimonials = [
  { quote: "Working with Deborah completely changed how I show up at work. I finally feel like I'm leading with intention rather than just reacting.", name: "James Okoye", role: "CEO", company: "Meridian Group", init: "JO" },
  { quote: "She holds a mirror to your patterns and helps you see yourself clearly. The shift in how I lead my team has been extraordinary.", name: "Priya Sharma", role: "VP People & Culture", company: "Vertex Technologies", init: "PS" },
  { quote: "I came in thinking I needed career advice. What I got was a complete shift in how I think about growth. World-class coaching.", name: "Marcus Chen", role: "Managing Director", company: "Atlas Capital Partners", init: "MC" },
];

export function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" style={{ padding: "7rem 4rem", background: "var(--bg2)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "4rem" }}>
            <div style={{ height: "1px", width: 32, background: "var(--accent)" }} />
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--accent)" }}>What Clients Say</span>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          {/* Quote */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <motion.div style={{ height: "2px", background: "var(--accent)", marginBottom: "1.8rem" }} initial={{ width: 0 }} animate={{ width: 56 }} transition={{ duration: 0.6, ease: EASE }} />

              <div style={{ display: "flex", gap: "3px", marginBottom: "1.5rem" }}>
                {[...Array(5)].map((_, i) => (
                  <motion.span key={i} style={{ color: "var(--accent)", fontSize: "0.95rem" }} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: i * 0.07, ease: EASE }}>★</motion.span>
                ))}
              </div>

              <blockquote style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(1.2rem, 2vw, 1.7rem)",
                fontWeight: 400, lineHeight: 1.55,
                fontStyle: "italic", color: "var(--ink)",
                marginBottom: "2rem",
              }}>
                "{testimonials[active].quote}"
              </blockquote>

              <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: "rgba(201,123,46,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-sans)", fontSize: "0.75rem", fontWeight: 700,
                  color: "var(--accent)", flexShrink: 0,
                }}>{testimonials[active].init}</div>
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.86rem", fontWeight: 600, color: "var(--ink)" }}>{testimonials[active].name}</p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", color: "var(--muted)" }}>{testimonials[active].role} · {testimonials[active].company}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Selector */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {testimonials.map((t, i) => (
              <motion.button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  textAlign: "left", padding: "1.4rem 1.6rem",
                  border: `1px solid ${active === i ? "rgba(201,123,46,0.4)" : "var(--border)"}`,
                  background: active === i ? "var(--background)" : "transparent",
                  borderRadius: "12px", cursor: "pointer",
                  position: "relative", overflow: "hidden",
                  boxShadow: active === i ? "0 4px 16px rgba(201,123,46,0.1)" : "none",
                }}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.2 }}
              >
                {active === i && (
                  <motion.div
                    layoutId="activeBar"
                    style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "3px", background: "var(--accent)", borderRadius: "0 2px 2px 0" }}
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                )}
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.84rem", fontWeight: 500, color: active === i ? "var(--ink)" : "var(--muted)", marginBottom: "0.2rem" }}>{t.name}</p>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", color: "var(--muted)" }}>{t.role}</p>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", color: "rgba(28,23,18,0.35)" }}>{t.company}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
