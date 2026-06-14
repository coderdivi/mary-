import { useEffect, useState } from "react";
import { motion } from "motion/react";

const EASE = [0.25, 0.46, 0.45, 0.94];

export function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <section
      className="relative min-h-screen overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      {/* Warm background blobs — NOT a photo, just soft colour shapes */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "-10%", right: "-5%",
          width: "55vw", height: "55vw",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,123,46,0.13) 0%, transparent 70%)",
        }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={mounted ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 1.4, ease: EASE }}
      />
      <motion.div
        className="absolute pointer-events-none"
        style={{
          bottom: "-5%", left: "-8%",
          width: "40vw", height: "40vw",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(254,233,200,0.7) 0%, transparent 70%)",
        }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={mounted ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
      />

      <div
        className="relative max-w-7xl mx-auto px-8 min-h-screen"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", gap: "4rem" }}
      >
        {/* ── LEFT: Text ── */}
        <div style={{ paddingTop: "8rem", paddingBottom: "4rem" }}>
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.8rem" }}
          >
            <motion.div
              style={{ height: "1px", background: "var(--accent)", flexShrink: 0 }}
              initial={{ width: 0 }}
              animate={mounted ? { width: 40 } : {}}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
            />
            <span style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.7rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
            }}>
              Corporate &amp; Personal Life Coach
            </span>
          </motion.div>

          {/* Headline — each line clips up */}
          <h1 style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(2.8rem, 5.5vw, 5rem)",
            fontWeight: 400,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: "1.8rem",
            color: "var(--ink)",
          }}>
            {[
              { text: "Helping you grow", italic: false },
              { text: "with clarity,", italic: true },
              { text: "confidence & purpose.", italic: false },
            ].map((line, i) => (
              <span key={i} style={{ display: "block", overflow: "hidden" }}>
                <motion.span
                  style={{ display: "block", color: line.italic ? "var(--accent)" : "var(--ink)", fontStyle: line.italic ? "italic" : "normal" }}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={mounted ? { y: "0%", opacity: 1 } : {}}
                  transition={{ duration: 0.85, delay: 0.35 + i * 0.18, ease: EASE }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Sub copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.9, ease: EASE }}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "1.05rem",
              lineHeight: 1.8,
              color: "var(--muted)",
              maxWidth: "420px",
              marginBottom: "2.5rem",
            }}
          >
            Hi, I'm Deborah — I coach individuals and teams to unlock their full
            potential through clarity, confidence, and purposeful action.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 1.1, ease: EASE }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
          >
            <motion.a
              href="#contact"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                background: "var(--accent)", color: "#fff",
                padding: "0.9rem 2.2rem",
                fontFamily: "var(--font-sans)", fontSize: "0.86rem", fontWeight: 500,
                textDecoration: "none", position: "relative", overflow: "hidden",
              }}
              whileHover={{ scale: 1.02, backgroundColor: "var(--accent-h)" }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <motion.span
                style={{
                  position: "absolute", inset: 0,
                  background: "rgba(255,255,255,0.15)",
                  skewX: "-20deg",
                }}
                initial={{ x: "-100%" }}
                whileHover={{ x: "200%" }}
                transition={{ duration: 0.55, ease: EASE }}
              />
              <span style={{ position: "relative" }}>Book a Session</span>
              <span style={{ position: "relative", opacity: 0.7 }}>→</span>
            </motion.a>

            <motion.a
              href="#about"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                border: "1.5px solid var(--border)", color: "var(--ink)",
                padding: "0.9rem 2.2rem",
                fontFamily: "var(--font-sans)", fontSize: "0.86rem",
                textDecoration: "none", background: "transparent",
              }}
              whileHover={{ borderColor: "var(--accent)", color: "var(--accent)", scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Learn More
            </motion.a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={mounted ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 1.4, ease: EASE }}
            style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "2.5rem" }}
          >
            <div style={{ display: "flex" }}>
              {["JO","TK","SM","RO"].map((av, i) => (
                <motion.div
                  key={av}
                  style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: ["#C97B2E","#8B9E6A","#8A6A9A","#9E8A6A"][i],
                    border: "2px solid var(--background)",
                    marginLeft: i === 0 ? 0 : -8,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.6rem", fontWeight: 700, color: "#fff",
                    fontFamily: "var(--font-sans)",
                  }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={mounted ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1.5 + i * 0.08, ease: EASE }}
                >
                  {av}
                </motion.div>
              ))}
            </div>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "var(--muted)" }}>
              Trusted by <strong style={{ color: "var(--ink)" }}>200+</strong> clients
            </span>
          </motion.div>
        </div>

        {/* ── RIGHT: Photo + floating cards ── */}
        <motion.div
          style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "7rem" }}
          initial={{ opacity: 0, x: 40 }}
          animate={mounted ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.95, delay: 0.4, ease: EASE }}
        >
          {/* Stat pills — left side */}
          <div style={{ position: "absolute", left: "-1rem", top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {[
              { n: "12+", l: "Years" },
              { n: "200+", l: "Clients" },
              { n: "95%", l: "Success" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                style={{
                  background: "var(--surface)", border: "1px solid var(--border)",
                  borderRadius: "100px", padding: "0.4rem 0.9rem",
                  textAlign: "center",
                  boxShadow: "0 4px 14px rgba(28,23,18,0.08)",
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={mounted ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.0 + i * 0.12, ease: EASE }}
                whileHover={{ scale: 1.06, boxShadow: "0 8px 24px rgba(28,23,18,0.12)" }}
              >
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.05rem", color: "var(--accent)", lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.55rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.l}</div>
              </motion.div>
            ))}
          </div>

          {/* Photo frame */}
          <div style={{ position: "relative", width: "280px", height: "370px" }}>
            {/* Gold backplate */}
            <div style={{
              position: "absolute", inset: 0,
              borderRadius: "160px 160px 24px 24px",
              background: "rgba(201,123,46,0.15)",
              top: 12, left: 12, zIndex: 0,
            }} />

            {/* Photo box — pill shaped */}
            <motion.div
              style={{
                width: "100%", height: "100%",
                borderRadius: "160px 160px 24px 24px",
                overflow: "hidden",
                background: "linear-gradient(160deg, #E8C89A 0%, #C4965A 45%, #9A6E38 100%)",
                boxShadow: "0 32px 70px rgba(28,23,18,0.15)",
                position: "relative", zIndex: 1,
              }}
              whileHover={{ boxShadow: "0 40px 90px rgba(28,23,18,0.22)", y: -4 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {/* Silhouette */}
              <div style={{ position: "absolute", bottom: 55, left: "50%", transform: "translateX(-50%)", width: 90, height: 210, background: "rgba(255,255,255,0.14)", borderRadius: "60px 60px 0 0" }} />
              <div style={{ position: "absolute", bottom: 255, left: "50%", transform: "translateX(-50%)", width: 66, height: 66, background: "rgba(255,255,255,0.2)", borderRadius: "50%" }} />

              {/* Name plate */}
              <div style={{
                position: "absolute", bottom: "1.2rem",
                left: "50%", transform: "translateX(-50%)",
                background: "rgba(255,255,255,0.92)", backdropFilter: "blur(6px)",
                borderRadius: "10px", padding: "0.5rem 1.1rem",
                textAlign: "center", whiteSpace: "nowrap", zIndex: 2,
                boxShadow: "0 4px 14px rgba(28,23,18,0.1)",
              }}>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "0.92rem", color: "var(--ink)" }}>Deborah</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.66rem", color: "var(--muted)" }}>Replace with your photo</div>
              </div>
            </motion.div>

            {/* Floating chip 1 — top right */}
            <motion.div
              style={{
                position: "absolute", top: "8%", right: "-25%",
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: "14px", padding: "0.65rem 1rem",
                boxShadow: "0 8px 28px rgba(28,23,18,0.1)",
                display: "flex", alignItems: "center", gap: "0.5rem",
                whiteSpace: "nowrap", zIndex: 3,
                transform: "rotate(3deg)",
              }}
              initial={{ opacity: 0, scale: 0.85, y: -10 }}
              animate={mounted ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.4, ease: EASE }}
              whileHover={{ y: -4, rotate: 0, boxShadow: "0 14px 36px rgba(28,23,18,0.14)" }}
            >
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#4CAF50", boxShadow: "0 0 0 3px rgba(76,175,80,0.2)" }} />
              <div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", fontWeight: 600, color: "var(--ink)" }}>Available Now</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.62rem", color: "var(--muted)" }}>Open for clients</div>
              </div>
            </motion.div>

            {/* Floating chip 2 — middle right */}
            <motion.div
              style={{
                position: "absolute", bottom: "30%", right: "-22%",
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: "14px", padding: "0.65rem 1rem",
                boxShadow: "0 8px 28px rgba(28,23,18,0.1)",
                display: "flex", alignItems: "center", gap: "0.5rem",
                whiteSpace: "nowrap", zIndex: 3,
                transform: "rotate(-2deg)",
              }}
              initial={{ opacity: 0, scale: 0.85, y: -10 }}
              animate={mounted ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.6, ease: EASE }}
              whileHover={{ y: -4, rotate: 0, boxShadow: "0 14px 36px rgba(28,23,18,0.14)" }}
            >
              <span style={{ fontSize: "1rem" }}>🏆</span>
              <div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", fontWeight: 600, color: "var(--ink)" }}>40+ Corporate</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.62rem", color: "var(--muted)" }}>Engagements</div>
              </div>
            </motion.div>

            {/* Floating chip 3 — bottom left */}
            <motion.div
              style={{
                position: "absolute", bottom: "8%", left: "-20%",
                background: "rgba(201,123,46,0.08)", border: "1px solid rgba(201,123,46,0.2)",
                borderRadius: "14px", padding: "0.55rem 0.95rem",
                boxShadow: "0 6px 20px rgba(201,123,46,0.1)",
                whiteSpace: "nowrap", zIndex: 3,
                transform: "rotate(2deg)",
              }}
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={mounted ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.8, ease: EASE }}
              whileHover={{ y: -3, rotate: 0 }}
            >
              <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.76rem", fontWeight: 600, color: "var(--accent)" }}>ICF Certified Coach</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
