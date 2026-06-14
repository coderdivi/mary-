import { motion } from "motion/react";
import { FadeIn } from "./FadeIn";

const EASE = [0.25, 0.46, 0.45, 0.94];

const projects = [
  { category: "Corporate Coaching", title: "Leadership Transformation at Scale", summary: "A 12-month embedded programme with a 200-person tech company, reshaping how senior managers led their teams through rapid growth.", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&auto=format" },
  { category: "Group Workshop", title: "Trust & Communication Workshop Series", summary: "A four-session workshop for a financial services team experiencing high attrition — resulting in a 34% drop in voluntary turnover within 8 months.", image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=600&fit=crop&auto=format" },
  { category: "1-on-1 Coaching", title: "Career Pivot & Confidence Rebuild", summary: "Six months of personal coaching with a senior analyst ready to leave her career — who instead rediscovered her purpose and was promoted.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=600&fit=crop&auto=format" },
];

export function Work() {
  return (
    <section id="work" style={{ padding: "7rem 4rem", background: "var(--background)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.2rem" }}>
            <div style={{ height: "1px", width: 32, background: "var(--accent)" }} />
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--accent)" }}>Coaching in Action</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "end", marginBottom: "4rem" }}>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 3vw, 2.8rem)", fontWeight: 400, lineHeight: 1.1, color: "var(--ink)" }}>
              Making a difference<br /><em style={{ fontStyle: "italic", color: "var(--accent)" }}>through coaching.</em>
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.93rem", lineHeight: 1.82, color: "var(--muted)" }}>
              I have had the privilege of working with organisations, teams, entrepreneurs, and individuals from diverse backgrounds — helping them navigate growth and transformation.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2rem" }}>
          {projects.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.12}>
              <motion.div
                style={{ cursor: "default" }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <div style={{ overflow: "hidden", marginBottom: "1.4rem", aspectRatio: "4/3" }}>
                  <motion.img
                    src={p.image} alt={p.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.6rem" }}>
                  <div style={{ height: "1px", width: 20, background: "rgba(201,123,46,0.4)" }} />
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)" }}>{p.category}</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", fontWeight: 400, lineHeight: 1.3, color: "var(--ink)", marginBottom: "0.7rem" }}>{p.title}</h3>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", lineHeight: 1.75, color: "var(--muted)", marginBottom: "1rem" }}>{p.summary}</p>
                <motion.a href="#" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontFamily: "var(--font-sans)", fontSize: "0.78rem", color: "var(--accent)", textDecoration: "none", borderBottom: "1px solid rgba(201,123,46,0.25)", paddingBottom: "1px" }} whileHover={{ gap: "0.7rem" }} transition={{ duration: 0.2 }}>
                  Read case study →
                </motion.a>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
