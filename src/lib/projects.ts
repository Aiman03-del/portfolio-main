import { useEffect, useState } from "react";
import { profileData } from "../data/profile";

export type PortfolioProject = (typeof profileData.projects)[number];

/*
 * Live project data comes from the server-side portfolio's Neon database
 * (aiman-portfolio-ssr.vercel.app), which is the single source Siam edits
 * in its admin panel. The static list in profile.ts is only a fallback
 * (first paint / API unreachable) and enrichment (category, GitHub link,
 * long description, gallery labels) for projects the database row does
 * not carry those fields for.
 */
const SSR_ORIGIN = "https://aiman-portfolio-ssr.vercel.app";
const FEED_URL = `${SSR_ORIGIN}/api/public/projects`;

type DbProject = {
  slug: string;
  title: string;
  description?: string;
  demo_url?: string;
  image?: string;
  gallery?: string[];
  featured?: boolean;
  sort_order?: number;
  tags?: string[];
};

/* Database slugs that differ from the static ids in profile.ts. */
const SLUG_ALIASES: Record<string, string> = {
  falcon: "falcon-warriors",
  aimanos: "aimanos-pro",
  "fourier-visualiser": "fourier",
  "lor-sombre": "l-or-sombre",
  "l-or-sombre": "l-or-sombre",
  noir: "noir-expresso",
};


/* Agreed presentation order (2026-12-14 night: JR Sportswear,
   FreshHire, Visimet first), applied code-side so the live
   Neon DB does not need to change for the preview. AviHire is professional
   / internship work shown separately on the home page, so it sits after the
   personal projects here and is filtered out of the personal grid. */
const ORDER = [
  "jr-sportswear",
  "freshhire",
  "visimet",
  "wicketline",
  "falcon-warriors",
  "wavvy",
  "cineorbit",
  "brainiacs",
  "resumly",
  "aimanos-pro",
  "avihire",
  "fourier",
  "glowify",
  "l-or-sombre",
  "healers",
  "noir-expresso",
];
const SELECTED = new Set(ORDER.slice(0, 6));
/* Live links verified 2026-12-14; these override any stale DB value. */
const DEMO_OVERRIDES: Record<string, string> = {
  freshhire: "https://freshhirehub.vercel.app/",
  cineorbit: "https://cineorbit1.vercel.app/",
  wavvy: "https://wavvyplay.vercel.app/",
  wicketline: "https://wicketline.vercel.app/",
  avihire: "https://avihire.co",
  /* Live check 2026-12-14: these return 404 / a coming-soon page, so no
     "View live site" button is shown for them until they are redeployed. */
  fourier: "",
  glowify: "",
  "l-or-sombre": "",
  healers: "",
};
const TITLE_OVERRIDES: Record<string, string> = {
  "noir-expresso": "Noir Espresso",
};

const abs = (u?: string) =>
  !u ? "" : u.startsWith("http") ? u : `${SSR_ORIGIN}${u.startsWith("/") ? "" : "/"}${u}`;

function merge(db: DbProject[]): PortfolioProject[] {
  const statics = profileData.projects;
  const byId = new Map(statics.map((p) => [p.id, p]));
  const used = new Set<string>();

  const merged = db.map((row) => {
    const id = SLUG_ALIASES[row.slug] ?? row.slug;
    const base = byId.get(id);
    if (base) used.add(base.id);
    const gallery =
      base?.gallery && base.gallery.length
        ? base.gallery
        : row.gallery && row.gallery.length
          ? row.gallery.map((src) => ({ src: abs(src), label: row.title }))
          : [];
    return {
      id,
      title: TITLE_OVERRIDES[id] || row.title || base?.title || row.slug,
      category: base?.category ?? "Web app",
      shortDescription: base?.shortDescription || row.description || "",
      fullDescription: base?.fullDescription || row.description || "",
      techStack:
        row.tags && row.tags.length ? row.tags : (base?.techStack ?? []),
      image: base?.image || abs(row.image) || gallery[0]?.src || "",
      gallery,
      demoUrl: id in DEMO_OVERRIDES ? DEMO_OVERRIDES[id] : row.demo_url || base?.demoUrl || "",
      githubUrl: base?.githubUrl ?? "",
      featured: SELECTED.has(id),
    } satisfies PortfolioProject;
  });

  /* Keep any static project the database does not have yet, at the end,
     so nothing Siam already shows disappears. */
  for (const p of statics) if (!used.has(p.id)) merged.push(p);
  const rank = (id: string) => {
    const i = ORDER.indexOf(id);
    return i === -1 ? ORDER.length : i;
  };
  return merged.sort((a, b) => rank(a.id) - rank(b.id));
}

let cache: PortfolioProject[] | null = null;
let inflight: Promise<PortfolioProject[]> | null = null;

function load(): Promise<PortfolioProject[]> {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetch(FEED_URL)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        const rows: DbProject[] = Array.isArray(d?.projects) ? d.projects : [];
        if (!rows.length) throw new Error("empty feed");
        cache = merge(rows);
        return cache;
      })
      .catch(() => FALLBACK);
  }
  return inflight;
}

/** Projects from the Neon DB feed; static list until it arrives / on failure. */
const FALLBACK = [...profileData.projects]
  .map((p) => ({ ...p, featured: SELECTED.has(p.id) }))
  .sort((a, b) => {
    const rank = (id: string) => {
      const i = ORDER.indexOf(id);
      return i === -1 ? ORDER.length : i;
    };
    return rank(a.id) - rank(b.id);
  });

export function useProjects(): PortfolioProject[] {
  const [projects, setProjects] = useState<PortfolioProject[]>(
    cache ?? FALLBACK,
  );
  useEffect(() => {
    let live = true;
    load().then((p) => {
      if (live) setProjects(p);
    });
    return () => {
      live = false;
    };
  }, []);
  return projects;
}
