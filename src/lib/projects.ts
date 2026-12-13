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
      row.gallery && row.gallery.length
        ? row.gallery.map((src, i) => ({
            src: abs(src),
            label: base?.gallery?.[i]?.label ?? row.title,
          }))
        : (base?.gallery ?? []);
    return {
      id,
      title: row.title || base?.title || row.slug,
      category: base?.category ?? "Web app",
      shortDescription: row.description || base?.shortDescription || "",
      fullDescription: base?.fullDescription || row.description || "",
      techStack:
        row.tags && row.tags.length ? row.tags : (base?.techStack ?? []),
      image: abs(row.image) || base?.image || gallery[0]?.src || "",
      gallery,
      demoUrl: row.demo_url || base?.demoUrl || "",
      githubUrl: base?.githubUrl ?? "",
      featured: Boolean(row.featured),
    } satisfies PortfolioProject;
  });

  /* Keep any static project the database does not have yet, at the end,
     so nothing Siam already shows disappears. */
  for (const p of statics) if (!used.has(p.id)) merged.push(p);
  return merged;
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
      .catch(() => profileData.projects);
  }
  return inflight;
}

/** Projects from the Neon DB feed; static list until it arrives / on failure. */
export function useProjects(): PortfolioProject[] {
  const [projects, setProjects] = useState<PortfolioProject[]>(
    cache ?? profileData.projects,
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
