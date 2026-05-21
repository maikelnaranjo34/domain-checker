"use client";

import { useState } from "react";

type DomainResult = {
  domain?: string;
  available?: boolean;
  affiliateUrl?: string;
  error?: string;
};

export default function Home() {
  const [domain, setDomain] = useState("");
  const [result, setResult] = useState<DomainResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function checkDomain() {
    if (!domain.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(
        `/api/check-domain?domain=${encodeURIComponent(domain)}`
      );

      const data: DomainResult = await response.json();
      setResult(data);
    } catch {
      setResult({ error: "Could not check domain. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.badge}>Domain Availability Checker</div>

        <h1 style={styles.title}>
          Find the perfect domain name for your next business.
        </h1>

        <p style={styles.subtitle}>
          Search a domain, check if it is available, and buy it through a trusted registrar.
        </p>

        <div style={styles.searchBox}>
          <input
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") checkDomain();
            }}
            placeholder="example: miamilaptoprepair.com"
            style={styles.input}
          />

          <button onClick={checkDomain} style={styles.button}>
            {loading ? "Checking..." : "Check Domain"}
          </button>
        </div>

        <p style={styles.disclosure}>
          Affiliate disclosure: This page may contain affiliate links. If you purchase
          through these links, I may earn a commission at no extra cost to you.
          Domain availability and pricing can change. Always confirm final details
          at checkout.
        </p>
      </section>

      {result && (
        <section style={styles.resultWrapper}>
          {result.error ? (
            <div style={styles.errorCard}>
              <h2 style={styles.cardTitle}>Something went wrong</h2>
              <p>{result.error}</p>
            </div>
          ) : (
            <div style={styles.resultCard}>
              <p style={styles.label}>Search result</p>
              <h2 style={styles.domainName}>{result.domain}</h2>

              {result.available ? (
                <>
                  <p style={styles.available}>Available</p>
                  <p style={styles.resultText}>
                    This domain appears to be available. Click below to confirm
                    availability and final pricing.
                  </p>

                  {result.affiliateUrl && (
                    <a
                      href={result.affiliateUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={styles.buyButton}
                    >
                      Buy this domain
                    </a>
                  )}
                </>
              ) : (
                <>
                  <p style={styles.notAvailable}>Not available</p>
                  <p style={styles.resultText}>
                    This domain appears to be taken. Try another name or extension.
                  </p>
                </>
              )}
            </div>
          )}
        </section>
      )}

      <section style={styles.features}>
        <div style={styles.featureCard}>
          <h3>Fast Search</h3>
          <p>Quickly check domain ideas for your business, project, or brand.</p>
        </div>

        <div style={styles.featureCard}>
          <h3>Business Friendly</h3>
          <p>Perfect for entrepreneurs, small businesses, and website creators.</p>
        </div>

        <div style={styles.featureCard}>
          <h3>Direct Purchase</h3>
          <p>Go directly to the registrar to confirm and buy the domain.</p>
        </div>
      </section>
            <footer style={styles.footer}>
        <a href="/privacy" style={styles.footerLink}>Privacy Policy</a>
        <a href="/terms" style={styles.footerLink}>Terms of Use</a>
        <a href="/affiliate-disclosure" style={styles.footerLink}>Affiliate Disclosure</a>
        <a href="/contact" style={styles.footerLink}>Contact</a>
      </footer>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top left, #2563eb 0, transparent 35%), linear-gradient(135deg, #020617 0%, #0f172a 50%, #111827 100%)",
    color: "white",
    fontFamily: "Arial, Helvetica, sans-serif",
    padding: "40px 20px",
  },
  hero: {
    maxWidth: "900px",
    margin: "0 auto",
    textAlign: "center",
    paddingTop: "70px",
  },
  badge: {
    display: "inline-block",
    padding: "8px 16px",
    borderRadius: "999px",
    background: "rgba(59, 130, 246, 0.18)",
    border: "1px solid rgba(147, 197, 253, 0.35)",
    color: "#bfdbfe",
    fontSize: "14px",
    marginBottom: "24px",
  },
  title: {
    fontSize: "clamp(40px, 7vw, 72px)",
    lineHeight: "1.05",
    margin: "0",
    fontWeight: 800,
    letterSpacing: "-2px",
  },
  subtitle: {
    maxWidth: "680px",
    margin: "24px auto 0",
    fontSize: "20px",
    lineHeight: "1.6",
    color: "#cbd5e1",
  },
  searchBox: {
    margin: "40px auto 0",
    maxWidth: "760px",
    display: "flex",
    gap: "12px",
    background: "rgba(255, 255, 255, 0.08)",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    padding: "12px",
    borderRadius: "20px",
    boxShadow: "0 30px 80px rgba(0, 0, 0, 0.35)",
  },
  input: {
    flex: 1,
    padding: "18px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "#020617",
    color: "white",
    fontSize: "16px",
    outline: "none",
  },
  button: {
    padding: "18px 28px",
    borderRadius: "14px",
    border: "none",
    background: "#3b82f6",
    color: "white",
    fontSize: "16px",
    fontWeight: 700,
    cursor: "pointer",
  },
  disclosure: {
    maxWidth: "760px",
    margin: "18px auto 0",
    fontSize: "13px",
    lineHeight: "1.5",
    color: "#94a3b8",
  },
  resultWrapper: {
    maxWidth: "760px",
    margin: "42px auto 0",
  },
  resultCard: {
    background: "rgba(255, 255, 255, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    borderRadius: "24px",
    padding: "32px",
    boxShadow: "0 30px 80px rgba(0, 0, 0, 0.35)",
  },
  errorCard: {
    background: "rgba(239, 68, 68, 0.12)",
    border: "1px solid rgba(248, 113, 113, 0.3)",
    borderRadius: "24px",
    padding: "32px",
  },
  label: {
    color: "#93c5fd",
    fontSize: "14px",
    margin: "0 0 8px",
  },
  cardTitle: {
    margin: "0 0 10px",
  },
  domainName: {
    fontSize: "34px",
    margin: "0 0 16px",
    wordBreak: "break-word",
  },
  available: {
    color: "#86efac",
    fontWeight: 800,
    fontSize: "22px",
    margin: "0 0 12px",
  },
  notAvailable: {
    color: "#fca5a5",
    fontWeight: 800,
    fontSize: "22px",
    margin: "0 0 12px",
  },
  resultText: {
    color: "#cbd5e1",
    lineHeight: "1.6",
    marginBottom: "24px",
  },
  buyButton: {
    display: "inline-block",
    background: "#22c55e",
    color: "white",
    padding: "15px 22px",
    borderRadius: "14px",
    textDecoration: "none",
    fontWeight: 800,
  },
  features: {
    maxWidth: "1000px",
    margin: "70px auto 0",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "18px",
  },
    featureCard: {
    background: "rgba(255, 255, 255, 0.08)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    borderRadius: "22px",
    padding: "24px",
    color: "#e5e7eb",
  },
  footer: {
    maxWidth: "1000px",
    margin: "70px auto 0",
    paddingTop: "30px",
    borderTop: "1px solid rgba(255, 255, 255, 0.12)",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "18px",
    color: "#94a3b8",
  },
  footerLink: {
    color: "#bfdbfe",
    textDecoration: "none",
    fontSize: "14px",
  },
};