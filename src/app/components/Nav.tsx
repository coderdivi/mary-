import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const EASE = [0.25, 0.46, 0.45, 0.94];

export function Nav() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    setMounted(true);
    return scrollY.on("change", (y) => setScrolled(y > 60));
  }, [scrollY]);

  const links = ["About", "Services", "Work", "Testimonials", "Contact"];

  return (
    <motion.nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
        padding: scrolled ? "0.9rem 4rem" : "1.4rem 4rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: scrolled ? "rgba(255,251,244,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(28,23,18,0.07)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 24px rgba(28,23,18,0.05)" : "none",
        transition: "all 0.4s ease",
      }}
      initial={{ y: -80, opacity: 0 }}
      animate={mounted ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
    >
      <motion.a
        href="#"
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "1.2rem", fontWeight: 400,
          color: "var(--ink)", textDecoration: "none",
          letterSpacing: "0.03em",
        }}
        whileHover={{ opacity: 0.7 }}
        transition={{ duration: 0.2 }}
      >
        Deb<em style={{ fontStyle: "italic", color: "var(--accent)" }}>orah</em>
      </motion.a>

      <div style={{ display: "flex", gap: "2.2rem", alignItems: "center" }}>
        {links.map((link, i) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.78rem", letterSpacing: "0.06em",
              textTransform: "uppercase", color: "var(--muted)",
              textDecoration: "none", position: "relative",
            }}
            initial={{ opacity: 0, y: -8 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.07, ease: EASE }}
            whileHover={{ color: "var(--ink)" }}
          >
            {link}
            <motion.span
              style={{
                position: "absolute", bottom: -2, left: 0,
                height: "1.5px", background: "var(--accent)",
              }}
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.25, ease: EASE }}
            />
          </motion.a>
        ))}

        <motion.a
          href="#contact"
          style={{
            background: "var(--accent)", color: "#fff",
            padding: "0.52rem 1.4rem",
            fontFamily: "var(--font-sans)", fontSize: "0.78rem", fontWeight: 500,
            textDecoration: "none", borderRadius: "4px",
            boxShadow: "0 4px 14px rgba(201,123,46,0.22)",
          }}
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          whileHover={{ background: "var(--accent-h)", scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition-custom={{ duration: 0.2 }}
        >
          Book a Call
        </motion.a>
      </div>
    </motion.nav>
  );
}
