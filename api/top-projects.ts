import { createSign } from "node:crypto";
import type { VercelRequest, VercelResponse } from "@vercel/node";

/*
 * Top portfolio projects by visitors (last 28 days, same range Visimet
 * shows by default), from the Google Analytics Data API.
 *
 * FreshHire is pinned first on the home page, and Professional Work
 * projects (AviHire, Mahi Bakery, JR Sportswear, Falcon Warriors) must
 * never appear in Selected Work, so all of those are excluded here;
 * this endpoint ranks the rest.
 *
 * To enable live data, set in Vercel (server-only, never exposed):
 *   GA_SERVICE_ACCOUNT_EMAIL  service account with Viewer access to the
 *                             GA4 properties below (GA account 418734327)
 *   GA_PRIVATE_KEY            its private key (PEM, \n escapes ok)
 * Optional:
 *   GA_PROPERTIES_JSON        {"slug":"propertyId", ...} merged over the
 *                             defaults, so new Visimet projects can be
 *                             added without a code change.
 * Without those env vars the endpoint returns the fallback order with
 * source: "fallback" — it never invents traffic numbers.
 */

const PINNED = new Set(["freshhire"]);

/* Professional Work slugs: shown in their own section, never Selected. */
const PROFESSIONAL_SLUGS = new Set([
  "avihire",
  "mahi-bakery",
  "jr-sportswear",
  "falcon-warriors",
]);

const DEFAULT_PROPERTIES: Record<string, string> = {
  "jr-sportswear": "569278444",
  freshhire: "567608851",
  cineorbit: "567619472",
  wavvy: "569413735",
  brainiacs: "569260365",
  "falcon-warriors": "569255118",
  "aimanos-pro": "569252530",
};

const FALLBACK_TOP = ["visimet", "wicketline", "wavvy", "cineorbit"];

function properties(): Record<string, string> {
  const merged = { ...DEFAULT_PROPERTIES };
  try {
    const extra = JSON.parse(process.env.GA_PROPERTIES_JSON || "{}");
    for (const [slug, id] of Object.entries(extra)) {
      if (typeof id === "string" && /^\d+$/.test(id)) merged[slug] = id;
    }
  } catch {
    /* ignore malformed override */
  }
  return merged;
}

const b64url = (input: Buffer | string) =>
  Buffer.from(input)
    .toString("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");

async function accessToken(): Promise<string | null> {
  const email = process.env.GA_SERVICE_ACCOUNT_EMAIL?.trim();
  const key = process.env.GA_PRIVATE_KEY?.replaceAll("\\n", "\n").trim();
  if (!email || !key) return null;
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(
    JSON.stringify({
      iss: email,
      scope: "https://www.googleapis.com/auth/analytics.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claims}`);
  const jwt = `${header}.${claims}.${b64url(signer.sign(key))}`;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string };
  return data.access_token ?? null;
}

async function totals(
  token: string,
  propertyId: string,
): Promise<{ users: number; views: number } | null> {
  const res = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        dateRanges: [{ startDate: "28daysAgo", endDate: "today" }],
        metrics: [{ name: "activeUsers" }, { name: "screenPageViews" }],
      }),
    },
  );
  if (!res.ok) return null;
  const data = (await res.json()) as {
    rows?: { metricValues?: { value?: string }[] }[];
  };
  const values = data.rows?.[0]?.metricValues ?? [];
  return {
    users: Number(values[0]?.value ?? 0),
    views: Number(values[1]?.value ?? 0),
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("cache-control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.setHeader("cdn-cache-control", "public, s-maxage=3600, stale-while-revalidate=86400");
  try {
    const token = await accessToken();
    if (!token) {
      return res.status(200).json({
        source: "fallback",
        range: "28d",
        top: FALLBACK_TOP,
        ranking: [],
      });
    }
    const entries = Object.entries(properties()).filter(
      ([slug]) => !PINNED.has(slug) && !PROFESSIONAL_SLUGS.has(slug),
    );
    const ranking = (
      await Promise.all(
        entries.map(async ([slug, id]) => {
          const t = await totals(token, id).catch(() => null);
          return t ? { slug, users: t.users, views: t.views } : null;
        }),
      )
    )
      .filter((r): r is { slug: string; users: number; views: number } => !!r)
      .sort((a, b) => b.users - a.users || b.views - a.views);
    if (!ranking.length) throw new Error("no GA data");
    return res.status(200).json({
      source: "ga",
      range: "28d",
      top: ranking.slice(0, 4).map((r) => r.slug),
      ranking,
    });
  } catch {
    return res.status(200).json({
      source: "fallback",
      range: "28d",
      top: FALLBACK_TOP,
      ranking: [],
    });
  }
}
