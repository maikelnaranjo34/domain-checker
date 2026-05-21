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
    if (!domain) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(
        `/api/check-domain?domain=${encodeURIComponent(domain)}`
      );

      const data: DomainResult = await response.json();

      setResult(data);
    } catch {
      setResult({ error: "Could not check domain." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ minHeight: "100vh", padding: "60px", fontFamily: "Arial" }}>
      <h1>Domain Availability Checker</h1>

      <p>
        Check if your business domain is available and buy it through our
        partner link.
      </p>

      <p style={{ fontSize: "14px", color: "#555" }}>
        Disclosure: This page may contain affiliate links. If you buy through
        our links, we may earn a commission at no extra cost to you.
      </p>

      <div style={{ marginTop: "30px" }}>
        <input
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="example: miamilaptoprepair.com"
          style={{
            padding: "12px",
            width: "350px",
            maxWidth: "100%",
            marginRight: "10px",
          }}
        />

        <button onClick={checkDomain} style={{ padding: "12px 20px" }}>
          {loading ? "Checking..." : "Check Domain"}
        </button>
      </div>

      {result && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            border: "1px solid #ccc",
          }}
        >
          {result.error ? (
            <p>Error: {result.error}</p>
          ) : (
            <>
              <h2>{result.domain}</h2>

              {result.available ? (
                <>
                  <p style={{ color: "green" }}>Available</p>

                  {result.affiliateUrl && (
                    <a
                      href={result.affiliateUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Buy domain
                    </a>
                  )}
                </>
              ) : (
                <p style={{ color: "red" }}>Not available</p>
              )}
            </>
          )}
        </div>
      )}
    </main>
  );
}