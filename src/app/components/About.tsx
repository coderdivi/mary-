import { FadeIn, ScaleIn, CountUp } from "./FadeIn";

export function About() {
  return (
    <section id="about" style={{ padding: "7rem 4rem", background: "var(--background)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "5rem", alignItems: "start", marginBottom: "5rem" }}>
          {/* Photo */}
          <ScaleIn delay={0.1}>
            <div style={{ position: "relative" }}>
              {/* Gold accent border */}
              <div style={{
                position: "absolute", top: -12, right: -12,
                width: "55%", height: "55%",
                border: "2px solid var(--accent-lt)",
                borderRadius: "4px", opacity: 0.6, pointerEvents: "none", zIndex: 0,
              }} />
              <div style={{
                width: "100%", aspectRatio: "3/4",
                borderRadius: "4px", overflow: "hidden",
                background: "linear-gradient(155deg, #E8C89A 0%, #C4965A 45%, #9A6E38 100%)",
                boxShadow: "0 28px 60px rgba(28,23,18,0.12)",
                position: "relative", zIndex: 1,
              }}>
                <div style={{ position: "absolute", bottom: 55, left: "50%", transform: "translateX(-50%)", width: "36%", height: "50%", background: "rgba(255,255,255,0.13)", borderRadius: "50% 50% 0 0" }} />
                <div style={{ position: "absolute", bottom: "53%", left: "50%", transform: "translateX(-50%)", width: "19%", paddingBottom: "19%", background: "rgba(255,255,255,0.18)", borderRadius: "50%" }} />
                <div style={{
                  position: "absolute", bottom: "1.2rem", left: "50%", transform: "translateX(-50%)",
                  background: "rgba(255,255,255,0.9)", backdropFilter: "blur(6px)",
                  borderRadius: "10px", padding: "0.45rem 1rem",
                  fontFamily: "var(--font-sans)", fontSize: "0.7rem", color: "#555",
                  whiteSpace: "nowrap", zIndex: 2, textAlign: "center",
                }}>
                  <div style={{ fontFamily: "var(--font-serif)", fontSize: "0.82rem", color: "var(--ink)" }}>Deborah</div>
                  <div>Replace with your photo</div>
                </div>
              </div>
              {/* Quote chip */}
              <div style={{
                position: "absolute", bottom: "-1.4rem", left: "-1.4rem",
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: "12px", padding: "0.85rem 1.1rem",
                boxShadow: "0 8px 28px rgba(28,23,18,0.1)",
                maxWidth: "210px", zIndex: 3, transform: "rotate(-2deg)",
              }}>
                <p style={{ fontFamily: "var(--font-sans)", fontStyle: "italic", fontSize: "0.78rem", lineHeight: 1.55, color: "var(--ink)", marginBottom: "0.35rem" }}>
                  "Coaching is helping people see what's already there."
                </p>
                <cite style={{ fontFamily: "var(--font-sans)", fontSize: "0.63rem", color: "var(--muted)", fontStyle: "normal" }}>— Deborah</cite>
              </div>
            </div>
          </ScaleIn>

          {/* Text */}
          <div>
            <FadeIn delay={0.15}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.2rem" }}>
                <div style={{ height: "1px", width: 32, background: "var(--accent)", flexShrink: 0 }} />
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--accent)" }}>About Me</span>
              </div>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.9rem, 3vw, 2.8rem)", fontWeight: 400, lineHeight: 1.2, marginBottom: "1.4rem", color: "var(--ink)" }}>
                Meet <em style={{ fontStyle: "italic", color: "var(--accent)" }}>Deborah</em>,<br />your coach.
              </h2>
            </FadeIn>
            <FadeIn delay={0.25}>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", lineHeight: 1.85, color: "var(--muted)", marginBottom: "1rem" }}>
                A Corporate and Personal Life Coach passionate about helping individuals and organisations thrive. With over a decade of experience, Deborah brings warmth, clarity, and rigour to every engagement.
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", lineHeight: 1.85, color: "var(--muted)", marginBottom: "1.8rem" }}>
                Her work bridges personal growth and organisational performance — helping people lead authentically and build careers that feel as good as they look.
              </p>
            </FadeIn>
            <FadeIn delay={0.35}>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.67rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "0.8rem" }}>Areas of focus</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                {["Personal Growth","Leadership Development","Career Clarity","Performance","People Management","Team Effectiveness","Confidence Building","Goal Achievement"].map((tag) => (
                  <span key={tag} style={{
                    background: "var(--bg2)", border: "1px solid var(--border)",
                    borderRadius: "100px", padding: "0.28rem 0.85rem",
                    fontFamily: "var(--font-sans)", fontSize: "0.74rem", color: "var(--ink)",
                    cursor: "default", transition: "all 0.2s",
                  }}
                  onMouseEnter={e => { (e.target as HTMLElement).style.background = "rgba(201,123,46,0.1)"; (e.target as HTMLElement).style.color = "var(--accent)"; }}
                  onMouseLeave={e => { (e.target as HTMLElement).style.background = "var(--bg2)"; (e.target as HTMLElement).style.color = "var(--ink)"; }}
                  >{tag}</span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1px", background: "var(--border)" }}>
          {[
            { value: 12, suffix: "+", label: "Years of Experience", sub: "Coaching individuals & orgs" },
            { value: 200, suffix: "+", label: "Clients Coached", sub: "Across industries" },
            { value: 40, suffix: "+", label: "Corporate Engagements", sub: "Teams & organisations" },
            { value: 95, suffix: "%", label: "Success Rate", sub: "Client goal achievement" },
          ].map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <div style={{
                background: "var(--background)", padding: "2rem 1.5rem", textAlign: "center",
                transition: "background 0.3s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--bg2)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--background)"; }}
              >
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "2.6rem", fontWeight: 400, color: "var(--accent)", lineHeight: 1, marginBottom: "0.3rem" }}>
                  <CountUp value={stat.value} suffix={stat.suffix} delay={i * 0.15} />
                </div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.78rem", fontWeight: 500, color: "var(--ink)", marginBottom: "0.2rem" }}>{stat.label}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.65rem", color: "var(--muted)" }}>{stat.sub}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
