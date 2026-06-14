import { motion } from "motion/react";
import { FadeIn } from "./FadeIn";

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "4rem", background: "var(--background)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
          <FadeIn>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", color: "var(--ink)", marginBottom: "0.8rem" }}>
              Deb<em style={{ fontStyle: "italic", color: "var(--accent)" }}>orah</em>
            </div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", lineHeight: 1.65, color: "var(--muted)", maxWidth: "240px" }}>
              Empowering people and organisations to grow with purpose, clarity, and confidence.
            </p>
          </FadeIn>
          {[
            { title: "Services", links: ["1-on-1 Coaching", "Group Workshops", "Corporate Packages", "Executive Coaching"] },
            { title: "Navigate", links: ["About", "Services", "Work", "Testimonials", "Contact"] },
            { title: "Connect", links: ["LinkedIn", "Instagram", "Twitter/X", "YouTube"] },
          ].map((col, i) => (
            <FadeIn key={col.title} delay={i * 0.1 + 0.1}>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(28,23,18,0.35)", marginBottom: "1rem" }}>{col.title}</p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {col.links.map(link => (
                  <li key={link}>
                    <motion.a href="#" style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "var(--muted)", textDecoration: "none", display: "inline-block" }}
                      whileHover={{ x: 4, color: "var(--accent)" }} transition={{ duration: 0.2 }}>
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.3}>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", color: "rgba(28,23,18,0.3)" }}>© {new Date().getFullYear()} Deborah. All rights reserved.</p>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              {["Privacy", "Terms", "Confidentiality"].map(link => (
                <motion.a key={link} href="#" style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", color: "rgba(28,23,18,0.3)", textDecoration: "none" }} whileHover={{ color: "var(--accent)" }} transition={{ duration: 0.2 }}>{link}</motion.a>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
