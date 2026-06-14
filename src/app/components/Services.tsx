import { motion } from "motion/react";
import { FadeIn, StaggerChildren } from "./FadeIn";

const EASE = [0.25, 0.46, 0.45, 0.94];

const corporate = [
  { icon: "🎯", title: "Leadership Development", desc: "Build the skills, mindset and presence to lead with confidence at every level.", topics: ["Authentic leadership", "Decision-making", "Influence without authority"] },
  { icon: "👥", title: "Team Management", desc: "Turn friction into trust and potential into measurable team performance.", topics: ["Team dynamics", "Conflict resolution", "Accountability"] },
  { icon: "📈", title: "Employee Performance", desc: "Unlock sustained performance through clarity, motivation and the right support.", topics: ["Goal setting & OKRs", "Feedback culture", "Performance mindset"] },
  { icon: "💬", title: "Workplace Communication", desc: "Build honest, effective communication that reduces misalignment and drives results.", topics: ["Assertive communication", "Collaboration", "Difficult conversations"] },
  { icon: "👔", title: "Executive Coaching", desc: "A dedicated partnership for senior leaders navigating complex challenges.", topics: ["C-suite presence", "Strategic thinking", "Leading through change"] },
  { icon: "🏗️", title: "Organisational Growth", desc: "Build the culture and people capabilities your organisation needs to scale.", topics: ["Culture design", "Talent development", "Change management"] },
];

const personal = [
  { icon: "🌱", title: "Personal Development", desc: "Build the self-awareness, habits and mindset to grow consistently in every area.", topics: ["Identity & values", "Habit formation", "Emotional resilience"] },
  { icon: "💪", title: "Confidence Building", desc: "Rediscover your natural confidence as a deep, unshakeable foundation.", topics: ["Inner critic work", "Presence", "Courageous action"] },
  { icon: "🎯", title: "Goal Setting", desc: "Set goals that excite you — and build the systems to follow through every time.", topics: ["Vision mapping", "Priority frameworks", "Progress tracking"] },
  { icon: "🧭", title: "Career Direction", desc: "Find clarity on where you're headed and build a path that truly fits you.", topics: ["Career mapping", "Strengths", "Transition planning"] },
  { icon: "🧠", title: "Mindset Coaching", desc: "Rewire the thought patterns keeping you stuck and replace them with growth beliefs.", topics: ["Growth mindset", "Limiting beliefs", "Mental fitness"] },
  { icon: "🤝", title: "Accountability Coaching", desc: "Build the structure and momentum that keeps you moving forward consistently.", topics: ["Weekly check-ins", "Commitment devices", "Sustainable momentum"] },
];

function ServiceCard({ item, featured = false, gold = false }: { item: typeof corporate[0]; featured?: boolean; gold?: boolean }) {
  return (
    <motion.div
      style={{
        background: featured ? "var(--accent)" : gold ? "rgba(201,123,46,0.06)" : "var(--surface)",
        border: `1px solid ${featured ? "transparent" : gold ? "rgba(201,123,46,0.2)" : "var(--border)"}`,
        borderRadius: "20px", padding: "2rem 1.8rem",
        position: "relative", overflow: "hidden",
        boxShadow: featured ? "0 12px 40px rgba(201,123,46,0.25)" : "0 4px 16px rgba(28,23,18,0.05)",
      }}
      whileHover={{ y: -6, boxShadow: featured ? "0 28px 60px rgba(201,123,46,0.35)" : "0 20px 48px rgba(28,23,18,0.1)" }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {/* Hover accent line */}
      <motion.div
        style={{ position: "absolute", bottom: 0, left: 0, height: "2px", background: "var(--accent)" }}
        initial={{ width: 0 }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.4, ease: EASE }}
      />

      <div style={{
        width: 48, height: 48, borderRadius: "14px",
        background: featured ? "rgba(255,255,255,0.15)" : "rgba(201,123,46,0.08)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "1.3rem", marginBottom: "1.3rem",
      }}>{item.icon}</div>

      <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", fontWeight: 400, color: featured ? "#fff" : "var(--ink)", marginBottom: "0.6rem", lineHeight: 1.2 }}>{item.title}</h3>
      <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.83rem", lineHeight: 1.75, color: featured ? "rgba(255,255,255,0.65)" : "var(--muted)", marginBottom: "1.4rem" }}>{item.desc}</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1.5rem" }}>
        {item.topics.map(t => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontFamily: "var(--font-sans)", fontSize: "0.78rem", color: featured ? "rgba(255,255,255,0.8)" : "var(--ink)" }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: featured ? "rgba(255,255,255,0.5)" : "var(--accent)", flexShrink: 0 }} />
            {t}
          </div>
        ))}
      </div>

      <motion.a
        href="#contact"
        style={{
          display: "inline-flex", alignItems: "center", gap: "0.4rem",
          fontFamily: "var(--font-sans)", fontSize: "0.78rem", fontWeight: 500,
          color: featured ? "#fff" : "var(--accent)",
          textDecoration: "none",
          borderBottom: `1px solid ${featured ? "rgba(255,255,255,0.3)" : "rgba(201,123,46,0.25)"}`,
          paddingBottom: "1px",
        }}
        whileHover={{ gap: "0.75rem" }}
        transition={{ duration: 0.2 }}
      >
        Learn More →
      </motion.a>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" style={{ padding: "7rem 4rem", background: "var(--bg2)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.2rem" }}>
            <div style={{ height: "1px", width: 32, background: "var(--accent)" }} />
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--accent)" }}>What I Offer</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "end", marginBottom: "3.5rem" }}>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 3vw, 2.8rem)", fontWeight: 400, lineHeight: 1.1, color: "var(--ink)" }}>
              Services built for<br /><em style={{ fontStyle: "italic", color: "var(--accent)" }}>real transformation.</em>
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.93rem", lineHeight: 1.82, color: "var(--muted)" }}>
              Whether you're an individual seeking clarity, a team building better dynamics, or a company investing in its people — there's a path designed for you.
            </p>
          </div>
        </FadeIn>

        {/* Tabs */}
        <FadeIn delay={0.15}>
          <div id="svc-tabs" style={{ display: "flex", gap: "0.5rem", marginBottom: "2.5rem", borderBottom: "1px solid var(--border)" }}>
            {["🏢 Corporate Coaching", "🌱 Personal Life Coaching"].map((tab, i) => (
              <button
                key={tab}
                onClick={() => {
                  document.querySelectorAll(".svc-panel").forEach((p, pi) => {
                    (p as HTMLElement).style.display = pi === i ? "grid" : "none";
                  });
                  document.querySelectorAll(".svc-tab").forEach((t, ti) => {
                    (t as HTMLElement).style.color = ti === i ? "var(--accent)" : "var(--muted)";
                    (t as HTMLElement).style.borderBottom = ti === i ? "2px solid var(--accent)" : "2px solid transparent";
                  });
                }}
                className="svc-tab"
                style={{
                  fontFamily: "var(--font-sans)", fontSize: "0.82rem", fontWeight: 500,
                  color: i === 0 ? "var(--accent)" : "var(--muted)",
                  background: "none", border: "none", cursor: "pointer",
                  padding: "0.65rem 1.3rem",
                  borderBottom: i === 0 ? "2px solid var(--accent)" : "2px solid transparent",
                  transition: "all 0.25s",
                }}
              >{tab}</button>
            ))}
          </div>
        </FadeIn>

        {/* Corporate panel */}
        <div className="svc-panel" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.2rem" }}>
          {corporate.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.08}>
              <ServiceCard item={item} featured={i === 1} gold={i === 4} />
            </FadeIn>
          ))}
        </div>

        {/* Personal panel */}
        <div className="svc-panel" style={{ display: "none", gridTemplateColumns: "repeat(3,1fr)", gap: "1.2rem" }}>
          {personal.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.08}>
              <ServiceCard item={item} featured={i === 1} gold={i === 4} />
            </FadeIn>
          ))}
        </div>

        {/* CTA strip */}
        <FadeIn delay={0.2}>
          <div style={{
            marginTop: "3.5rem", background: "var(--background)",
            border: "1px solid var(--border)", borderRadius: "20px",
            padding: "2.2rem 2.5rem", display: "flex",
            justifyContent: "space-between", alignItems: "center", gap: "2rem",
          }}>
            <div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", color: "var(--ink)", marginBottom: "0.3rem" }}>Not sure where to start?</div>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.84rem", color: "var(--muted)" }}>Book a free 30-minute discovery call — no commitment, just a conversation.</div>
            </div>
            <div style={{ display: "flex", gap: "0.8rem", flexShrink: 0 }}>
              <motion.a href="#contact" style={{ background: "var(--accent)", color: "#fff", padding: "0.75rem 1.7rem", fontFamily: "var(--font-sans)", fontSize: "0.83rem", fontWeight: 500, textDecoration: "none", borderRadius: "4px", boxShadow: "0 6px 20px rgba(201,123,46,0.25)" }} whileHover={{ y: -1, scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>Book a Free Call →</motion.a>
              <motion.a href="#services" style={{ background: "transparent", color: "var(--ink)", border: "1.5px solid var(--border)", padding: "0.75rem 1.7rem", fontFamily: "var(--font-sans)", fontSize: "0.83rem", textDecoration: "none", borderRadius: "4px" }} whileHover={{ borderColor: "var(--ink)", y: -1 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>View All</motion.a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
