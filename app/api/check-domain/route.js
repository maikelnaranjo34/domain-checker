import { NextResponse } from "next/server";

function normalizeDomain(domain) {
  return domain
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "");
}

function isValidDomain(domain) {
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(domain);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const rawDomain = searchParams.get("domain");

  if (!rawDomain) {
    return NextResponse.json({ error: "Missing domain" }, { status: 400 });
  }

  const domain = normalizeDomain(rawDomain);

  if (!isValidDomain(domain)) {
    return NextResponse.json({ error: "Invalid domain format" }, { status: 400 });
  }

  /*
    DEMO MODE:
    This is only a fake checker for testing your website.
    Later we replace this with Namecheap API, Domainr API, or another real API.
  */

  const takenDomains = ["google.com", "amazon.com", "facebook.com", "openai.com"];
  const available = !takenDomains.includes(domain);

  return NextResponse.json({
    domain,
    available,
    affiliateUrl: `https://www.namecheap.com/domains/registration/results/?domain=${encodeURIComponent(domain)}`,
  });
}