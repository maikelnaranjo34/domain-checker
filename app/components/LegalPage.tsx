import Link from "next/link";
import React from "react";

type LegalPageProps = {
  title: string;
  lastUpdated?: string;
  children: React.ReactNode;
};

export default function LegalPage({
  title,
  lastUpdated = "May 2026",
  children,
}: LegalPageProps) {
  return (
    <main style={styles.page}>
      <nav style={styles.nav}>
        <Link href="/" style={styles.logo}>
          Domain Checker
        </Link>

        <div style={styles.navLinks}>
          <Link href="/privacy" style={styles.navLink}>
            Privacy
          </Link>
          <Link href="/terms" style={styles.navLink}>
            Terms
          </Link>
          <Link href="/affiliate-disclosure" style={styles.navLink}>
            Affiliate
          </Link>
          <Link href="/contact" style={styles.navLink}>
            Contact
          </Link>
        </div>
      </nav>

      <section style={styles.wrapper}>
        <div style={styles.badge}>Legal Information</div>

        <div style={styles.card}>
          <h1 style={styles.title}>{title}</h1>

          <div style={styles.content}>{children}</div>

          <p style={styles.updated}>Last updated: {lastUpdated}</p>

          <div style={styles.backBox}>
            <Link href="/" style={styles.backButton}>
              ← Back to Domain Checker
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top left, rgba(37, 99, 235, 0.45), transparent 35%), linear-gradient(135deg, #020617 0%, #0f172a 55%, #111827 100%)",
    color: "white",
    fontFamily: "Arial, Helvetica, sans-serif",
    padding: "24px",
  },
  nav: {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    padding: "12px 0 40px",
    flexWrap: "wrap",
  },
  logo: {
    color: "white",
    textDecoration: "none",
    fontWeight: 800,
    fontSize: "20px",
  },
  navLinks: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
  },
  navLink: {
    color: "#bfdbfe",
    textDecoration: "none",
    fontSize: "14px",
  },
  wrapper: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "30px 0 70px",
  },
  badge: {
    display: "inline-block",
    padding: "8px 14px",
    borderRadius: "999px",
    background: "rgba(59, 130, 246, 0.18)",
    border: "1px solid rgba(147, 197, 253, 0.35)",
    color: "#bfdbfe",
    fontSize: "13px",
    marginBottom: "18px",
  },
  card: {
    background: "rgba(255, 255, 255, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    borderRadius: "28px",
    padding: "clamp(28px, 5vw, 52px)",
    boxShadow: "0 30px 90px rgba(0, 0, 0, 0.38)",
    backdropFilter: "blur(14px)",
  },
  title: {
    fontSize: "clamp(34px, 5vw, 56px)",
    lineHeight: "1.05",
    margin: "0 0 28px",
    letterSpacing: "-1.5px",
  },
  content: {
    color: "#dbeafe",
    fontSize: "17px",
    lineHeight: "1.75",
  },
  updated: {
    marginTop: "36px",
    color: "#94a3b8",
    fontSize: "14px",
  },
  backBox: {
    marginTop: "34px",
    paddingTop: "24px",
    borderTop: "1px solid rgba(255, 255, 255, 0.12)",
  },
  backButton: {
    display: "inline-block",
    background: "#3b82f6",
    color: "white",
    padding: "13px 18px",
    borderRadius: "14px",
    textDecoration: "none",
    fontWeight: 800,
  },
};