import { CmsData } from "../types";

// Project detail data. Kept in the same order as src/data/profile.ts.
export const cmsData: CmsData = {
  projects: [
    {
      id: "freshhire",
      slug: "freshhire",
      title: "FreshHire",
      description: "A job board that only lists junior, intern and entry-level remote jobs.",
      longDescription: "FreshHire pulls junior, intern and entry-level remote jobs from six job boards and refreshes the list every five minutes. It has search and filters for date, salary and tags, user accounts with saved jobs and email alerts, employer job posting with admin approval, and an Easy Apply flow where applicants send their CV through the site.",
      tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      image: "/projects/gallery/freshhire-1.jpg",
      status: "Live",
      demoUrl: "https://freshhirehub.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/freshhire",
      stats: [
        { label: "Type", value: "Job board" },
        { label: "Data", value: "Six job boards, refreshed every 5 minutes" }
      ]
    },
    {
      id: "cineorbit",
      slug: "cineorbit",
      title: "CineOrbit",
      description: "Find movies, anime and dramas, with trailers and links to official streaming platforms.",
      longDescription: "CineOrbit uses live TMDB data to show trending and top-rated titles, with search, genre and language filters, cast and crew pages, and a watchlist. Every title links out to official streaming platforms and trailers.",
      tags: ["Next.js", "TypeScript", "TMDB API", "Tailwind CSS"],
      image: "/projects/gallery/cineorbit-1.jpg",
      status: "Live",
      demoUrl: "https://cineorbit1.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/cineorbit",
      stats: [
        { label: "Type", value: "Movie discovery" },
        { label: "Data", value: "TMDB API" }
      ]
    },
    {
      id: "falcon-warriors",
      slug: "falcon-warriors",
      title: "Falcon Warriors",
      description: "A tournament site for an eFootball community, with brackets, points tables and player profiles.",
      longDescription: "Falcon Warriors runs online eFootball tournaments for a gaming community. It has user accounts, tournament brackets, match fixtures and results, points tables, and player profiles with stats, backed by a Supabase database.",
      tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      image: "/projects/gallery/falcon-warriors-1.jpg",
      status: "Live",
      demoUrl: "https://falcon-warriors.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/FALCON-WARRIORS",
      stats: [
        { label: "Type", value: "Tournament platform" },
        { label: "Database", value: "Supabase" }
      ]
    },
    {
      id: "avihire",
      slug: "avihire",
      title: "AviHire",
      description: "A recruitment platform for aviation professionals in the US — team project (4 developers).",
      longDescription: "AviHire connects aviation professionals with employers. It was built by a team of 4 at Growthly IT during my internship; my contribution was the job board and the employer dashboard used to track applicants, building screens with Next.js and Tailwind CSS.",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/avihire-1.jpg",
      status: "Live",
      demoUrl: "https://avihire.co",
      stats: [
        { label: "Type", value: "Recruitment platform" },
        { label: "Team", value: "4 developers (Growthly IT)" },
        { label: "Role", value: "Frontend contributor — job board & employer dashboard" }
      ]
    },
    {
      id: "brainiacs",
      slug: "brainiacs",
      title: "Brainiacs",
      description: "A team workspace with boards, Kanban tasks and group chat.",
      longDescription: "Brainiacs is a collaboration workspace where each board has its own Kanban view and a channel for team conversation. It also has an activity feed, workspace search, a leaderboard, and public About, Pricing and FAQ pages.",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/brainiacs-1.jpg",
      status: "Live",
      demoUrl: "https://brainiacs-next.vercel.app",
      githubUrl: "https://github.com/Aiman03-del/Brainiacs-next",
      stats: [{ label: "Type", value: "Team workspace" }]
    },
    {
      id: "resumly",
      slug: "resumly",
      title: "Resumly",
      description: "A resume builder with a live preview and templates you can recolor in one click.",
      longDescription: "Resumly helps users build a resume with a split view: template list on the left, live preview on the right, and a color palette on top that recolors the whole resume.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/resumly-1.jpg",
      status: "Live",
      demoUrl: "https://myresumly.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/resumly",
      stats: [{ label: "Type", value: "Resume builder" }]
    },
    {
      id: "fourier",
      slug: "fourier",
      title: "Fourier",
      description: "A browser tool for cleaning up audio recordings.",
      longDescription: "Fourier cleans up voice recordings in the browser, reducing background noise so speech is easier to hear.",
      tags: ["React", "TypeScript", "Web Audio API"],
      image: "/projects/gallery/fourier-1.jpg",
      status: "Live",
      demoUrl: "https://fourier-1.vercel.app/",
      stats: [{ label: "Type", value: "Audio tool" }]
    },
    {
      id: "glowify",
      slug: "glowify",
      title: "Glowify",
      description: "A storefront front end for a skincare and beauty brand.",
      longDescription: "Glowify is a shop front end for a beauty brand, with product listings, category browsing and product pages.",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/glowify-1.jpg",
      status: "Live",
      demoUrl: "https://glowify-phi.vercel.app",
      githubUrl: "https://github.com/Aiman03-del/Glowify",
      stats: [{ label: "Type", value: "E-commerce front end" }]
    },
    {
      id: "l-or-sombre",
      slug: "l-or-sombre",
      title: "L'OR SOMBRE",
      description: "A dark, minimal website for a fashion and lifestyle brand.",
      longDescription: "A brand website with a dark color scheme, large imagery and simple page layouts.",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/l-or-sombre-1.jpg",
      status: "Live",
      demoUrl: "https://l-or-sombre.vercel.app",
      githubUrl: "https://github.com/Aiman03-del/L-OR-SOMBRE",
      stats: [{ label: "Type", value: "Brand website" }]
    },
    {
      id: "healers",
      slug: "healers",
      title: "Healers",
      description: "A music streaming app with playlists, trending tracks and search.",
      longDescription: "Healers is a music streaming app with trending playlists, new releases, song and artist search, and a dark player-style interface.",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/healers-1.jpg",
      status: "Live",
      demoUrl: "https://healers1.netlify.app",
      githubUrl: "https://github.com/Aiman03-del/Healers",
      stats: [{ label: "Type", value: "Music streaming app" }]
    },
    {
      id: "noir-expresso",
      slug: "noir-expresso",
      title: "Noir Expresso",
      description: "A landing page for a coffee brand.",
      longDescription: "A coffee brand landing page with a dark theme, product showcase and menu sections.",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/noir-expresso-1.jpg",
      status: "Live",
      demoUrl: "https://noir-expresso.vercel.app",
      githubUrl: "https://github.com/Aiman03-del/Noir-Expresso",
      stats: [{ label: "Type", value: "Brand website" }]
    }
  ],
  skills: []
};

export const fetchCmsData = async (): Promise<CmsData> => cmsData;

export const fetchProjectBySlug = async (slug: string) =>
  cmsData.projects.find((p) => p.slug === slug) || null;
