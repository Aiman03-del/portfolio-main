export const profileData = {
  personal: {
    name: "Aiman Uddin Siam",
    role: "Junior Full-Stack Developer",
    location: "Chattogram, Bangladesh",
    bio: "I build web applications with React, Next.js and TypeScript. I completed a paid web developer internship at Growthly IT, and before that I served in the Bangladesh Navy. I am open to remote junior roles and freelance projects.",
    email: "ausiaam83@gmail.com",
    githubUrl: "https://github.com/Aiman03-del",
    linkedinUrl: "https://www.linkedin.com/in/aiman-uddin-721011204",
    twitterUrl: "https://x.com/au_siaam",
    telegramUrl: "https://t.me/aimanwebdev"
  },
  experience: [
    {
      id: "growthly-internship",
      company: "Growthly IT",
      companyUrl: "https://avihire.co",
      role: "Web Developer Intern",
      duration: "Aug 2025 – Jan 2026",
      location: "Remote",
      description: "Paid internship with a German-based team. I worked on AviHire, a recruitment platform for aviation professionals in the US, as part of a 4-person team.",
      keyResponsibilities: [
        "Built pages and dashboard screens with Next.js, React and Tailwind CSS.",
        "Worked on the job board and the employer dashboard used to track applicants.",
        "Fixed layout and responsive issues across the site."
      ],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
    },
    {
      id: "bangladesh-navy",
      company: "Bangladesh Navy",
      companyUrl: "",
      role: "Service member",
      duration: "Dec 2021 – Apr 2024",
      location: "Bangladesh",
      description: "Served in the Bangladesh Navy for over two years before moving into web development.",
      keyResponsibilities: [] as string[],
      techStack: [] as string[]
    }
  ],
  projects: [
    {
      id: "visimet",
      title: "Visimet",
      category: "Analytics dashboard",
      shortDescription: "Google Analytics dashboard — sign in with Google and see your own GA4 sites, users, page views and locations in one clean view.",
      fullDescription: "Visimet is a public Google Analytics dashboard. You sign in with your Google account and it shows only your own GA4 data: top sites ranked by users, realtime visitors, page views, locations, devices and browsers, with auto-refresh, dark mode and shareable snapshot links.",
      techStack: ["Next.js", "Google Analytics API", "OAuth", "Cloudflare"],
      image: "/projects/gallery/visimet-1.jpg",
      gallery: [
        { src: "/projects/gallery/visimet-2.jpg", label: "Dashboard" },
        { src: "/projects/gallery/visimet-3.jpg", label: "Site details" },
        { src: "/projects/gallery/visimet-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://visimet.pages.dev",
      githubUrl: "",
      featured: true
    },
    {
      id: "jr-sportswear",
      title: "JR Sportswear",
      category: "E-commerce store",
      shortDescription: "A full online jersey store with a custom jersey builder, cart, order tracking and admin and staff panels.",
      fullDescription: "JR Sportswear is an e-commerce store for football jerseys — club, national team and retro collections with search, filters, sizes and player and fan versions. Customers get accounts, a cart and wishlist, cash-on-delivery and bKash checkout, coupons and order tracking. A custom jersey builder lets buyers upload their own design, and the admin and staff panels manage products, orders, customers, FAQs and store settings.",
      techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      image: "/projects/gallery/jr-sportswear-1.jpg",
      gallery: [
        { src: "/projects/gallery/jr-sportswear-2.jpg", label: "Shop" },
        { src: "/projects/gallery/jr-sportswear-3.jpg", label: "Custom jersey builder" },
        { src: "/projects/gallery/jr-sportswear-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://jr-sportswear.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/JR-Sportswear",
      featured: true
    },
    {
      id: "wicketline",
      title: "Wicketline",
      category: "Cricket scoring app",
      shortDescription: "Live cricket scoring and tournament management for local organisers — ball-by-ball scoring, fixtures, points tables and a public live link.",
      fullDescription: "Local cricket tournaments are usually scored on paper, so results and points tables are worked out by hand and nobody outside the ground can follow the match. Wicketline scores ball by ball from one phone, builds fixtures and points tables for six tournament formats, and shares a public live link anyone can open. It also ships as a free Android app, and scoring keeps working offline.",
      techStack: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Capacitor"],
      image: "/projects/gallery/wicketline-1.png",
      gallery: [
        { src: "/projects/gallery/wicketline-1.png", label: "Live scoring" }
      ],
      demoUrl: "https://wicketline.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/wicketline",
      featured: true
    },
    {
      id: "freshhire",
      title: "FreshHire",
      category: "Job board",
      shortDescription: "A job board that only lists junior, intern and entry-level remote jobs, so freshers do not have to filter out senior roles themselves.",
      fullDescription: "FreshHire pulls junior, intern and entry-level remote jobs from six job boards and refreshes the list every hour. It has search and filters for date, salary and tags, user accounts with saved jobs and email alerts, employer job posting with admin approval, and an Easy Apply flow where applicants send their CV through the site.",
      techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      image: "/projects/gallery/freshhire-1.jpg",
      gallery: [
        { src: "/projects/gallery/freshhire-2.jpg", label: "About FreshHire" },
        { src: "/projects/gallery/freshhire-3.jpg", label: "Post a job" },
        { src: "/projects/gallery/freshhire-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://freshhirehub.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/freshhire",
      featured: true
    },
    {
      id: "cineorbit",
      title: "CineOrbit",
      category: "Movie discovery",
      shortDescription: "A site for finding movies, anime and dramas, with posters, trailers and links to the official platforms where they stream.",
      fullDescription: "CineOrbit uses live TMDB data to show trending and top-rated titles, with search, genre and language filters, cast and crew pages, and a watchlist. Every title links out to official streaming platforms and trailers.",
      techStack: ["Next.js", "TypeScript", "TMDB API", "Tailwind CSS"],
      image: "/projects/gallery/cineorbit-1.jpg",
      gallery: [
        { src: "/projects/gallery/cineorbit-2.jpg", label: "Browse movies" },
        { src: "/projects/gallery/cineorbit-3.jpg", label: "Browse anime" },
        { src: "/projects/gallery/cineorbit-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://cineorbit1.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/cineorbit",
      featured: true
    },
    {
      id: "falcon-warriors",
      title: "Falcon Warriors",
      category: "Tournament platform",
      shortDescription: "A tournament site for an eFootball community, with fixtures, brackets, points tables and player profiles.",
      fullDescription: "Falcon Warriors runs online eFootball tournaments for a gaming community. It has user accounts, tournament brackets, match fixtures and results, points tables, and player profiles with stats, backed by a Supabase database.",
      techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      image: "/projects/gallery/falcon-warriors-1.jpg",
      gallery: [
        { src: "/projects/gallery/falcon-warriors-2.jpg", label: "Tournaments" },
        { src: "/projects/gallery/falcon-warriors-3.jpg", label: "Players" },
        { src: "/projects/gallery/falcon-warriors-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://falcon-warriors.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/FALCON-WARRIORS",
      featured: true
    },
    {
      id: "wavvy",
      title: "Wavvy",
      category: "Music streaming app",
      shortDescription: "A music streaming app with trending tracks, artist pages, playlists, synced lyrics and an AI song finder.",
      fullDescription: "Wavvy is a music streaming app with a custom backend and admin panel. Users can search songs by name and artist with the Ask Wavvy AI finder, build playlists, follow artists, read synced lyrics and resume playback where they left off. It installs as an app and keeps working on slow connections.",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
      image: "/projects/gallery/wavvy-1.jpg",
      gallery: [
        { src: "/projects/gallery/wavvy-2.jpg", label: "All Songs" },
        { src: "/projects/gallery/wavvy-3.jpg", label: "Artists" },
        { src: "/projects/gallery/wavvy-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://wavvyplay.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/wavvy",
      featured: true
    },
    {
      id: "aimanos-pro",
      title: "AimanOS Pro",
      category: "Desktop-style portfolio",
      shortDescription: "A macOS-style desktop portfolio in the browser, with draggable windows, a dock, Notes, Terminal, Safari and Chrome.",
      fullDescription: "AimanOS Pro is a desktop operating system recreated in the browser. Everything opens inside it: draggable windows, a magnifying dock, Notes with my profile and work, a working Terminal, Safari and Chrome browsers, Mail, Launchpad and Spotlight. On mobile it turns landscape like a real desktop.",
      techStack: ["JavaScript", "HTML", "CSS"],
      image: "/projects/gallery/aimanos-1.jpg",
      gallery: [
        { src: "/projects/gallery/aimanos-2.jpg", label: "Terminal" },
        { src: "/projects/gallery/aimanos-3.jpg", label: "Launchpad" },
        { src: "/projects/gallery/aimanos-mobile.jpg", label: "On mobile, in landscape" }
      ],
      demoUrl: "https://aimanos-pro.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/Siaam",
      featured: true
    },
    {
      id: "avihire",
      title: "AviHire",
      category: "Recruitment platform",
      shortDescription: "A recruitment platform for aviation professionals in the US. Built with a 4-person team during my internship at Growthly IT.",
      fullDescription: "AviHire connects aviation professionals with employers. It was built by a team of 4 at Growthly IT during my internship; my contribution was the job board and the employer dashboard used to track applicants, building screens with Next.js and Tailwind CSS.",
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/avihire-1.jpg",
      gallery: [
        { src: "/projects/gallery/avihire-2.jpg", label: "Job board" },
        { src: "/projects/gallery/avihire-3.jpg", label: "Companies" },
        { src: "/projects/gallery/avihire-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://avihire.co",
      githubUrl: "",
      featured: true
    },
    {
      id: "brainiacs",
      title: "Brainiacs",
      category: "Team workspace",
      shortDescription: "A team workspace with boards, Kanban tasks and group chat in one place.",
      fullDescription: "Brainiacs is a collaboration workspace where each board has its own Kanban view and a channel for team conversation. It also has an activity feed, workspace search, a leaderboard, and public About, Pricing and FAQ pages.",
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/brainiacs-1.jpg",
      gallery: [
        { src: "/projects/gallery/brainiacs-2.jpg", label: "Pricing" },
        { src: "/projects/gallery/brainiacs-3.jpg", label: "About" },
        { src: "/projects/gallery/brainiacs-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://brainiacs-next.vercel.app",
      githubUrl: "https://github.com/Aiman03-del/Brainiacs-next",
      featured: true
    },
    {
      id: "resumly",
      title: "Resumly",
      category: "Resume builder",
      shortDescription: "A resume builder with a live preview and templates you can recolor in one click.",
      fullDescription: "Resumly helps users build a resume with a split view: template list on the left, live preview on the right, and a color palette on top that recolors the whole resume.",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/resumly-1.jpg",
      gallery: [
        { src: "/projects/gallery/resumly-2.jpg", label: "Templates" },
        { src: "/projects/gallery/resumly-3.jpg", label: "Resume builder" },
        { src: "/projects/gallery/resumly-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://myresumly.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/resumly",
      featured: true
    },
    {
      id: "fourier",
      title: "Fourier",
      category: "Audio tool",
      shortDescription: "A browser tool for cleaning up audio recordings.",
      fullDescription: "Fourier cleans up voice recordings in the browser, reducing background noise so speech is easier to hear.",
      techStack: ["React", "TypeScript", "Web Audio API"],
      image: "/projects/gallery/fourier-1.jpg",
      gallery: [
        { src: "/projects/gallery/fourier-2.jpg", label: "How it works" },
        { src: "/projects/gallery/fourier-3.jpg", label: "Cleanup details" },
        { src: "/projects/gallery/fourier-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://fourier-1.vercel.app/",
      githubUrl: "",
      featured: false
    },
    {
      id: "glowify",
      title: "Glowify",
      category: "E-commerce front end",
      shortDescription: "A storefront front end for a skincare and beauty brand.",
      fullDescription: "Glowify is a shop front end for a beauty brand, with product listings, category browsing and product pages.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/glowify-1.jpg",
      gallery: [
        { src: "/projects/gallery/glowify-2.jpg", label: "Products" },
        { src: "/projects/gallery/glowify-3.jpg", label: "Product page" },
        { src: "/projects/gallery/glowify-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://glowify-phi.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/Glowify",
      featured: false
    },
    {
      id: "l-or-sombre",
      title: "L'OR SOMBRE",
      category: "Brand website",
      shortDescription: "A dark, minimal website for a fashion and lifestyle brand.",
      fullDescription: "A brand website with a dark color scheme, large imagery and simple page layouts.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/l-or-sombre-1.jpg",
      gallery: [
        { src: "/projects/gallery/l-or-sombre-2.jpg", label: "Collection" },
        { src: "/projects/gallery/l-or-sombre-3.jpg", label: "Journal" },
        { src: "/projects/gallery/l-or-sombre-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://l-or-sombre.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/L-OR-SOMBRE",
      featured: false
    },
    {
      id: "healers",
      title: "Healers",
      category: "Clinic website",
      shortDescription: "A clinic and healthcare site with services, doctors and appointment booking.",
      fullDescription: "Healers is a clinic and healthcare website with service pages, doctor profiles and appointment booking.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/healers-1.jpg",
      gallery: [
        { src: "/projects/gallery/healers-2.jpg", label: "Playlist view" },
        { src: "/projects/gallery/healers-3.jpg", label: "More tracks" },
        { src: "/projects/gallery/healers-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://healers1.netlify.app/",
      githubUrl: "https://github.com/Aiman03-del/Healers",
      featured: false
    },
    {
      id: "noir-expresso",
      title: "Noir Espresso",
      category: "Brand website",
      shortDescription: "A landing page for a coffee brand.",
      fullDescription: "A coffee brand landing page with a dark theme, product showcase and menu sections.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/gallery/noir-expresso-1.jpg",
      gallery: [
        { src: "/projects/gallery/noir-expresso-2.jpg", label: "Menu" },
        { src: "/projects/gallery/noir-expresso-3.jpg", label: "Menu details" },
        { src: "/projects/gallery/noir-expresso-mobile.jpg", label: "On mobile" }
      ],
      demoUrl: "https://noir-expresso.vercel.app",
      githubUrl: "https://github.com/Aiman03-del/Noir-Expresso",
      featured: false
    }
  ],
  skills: {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
    backend: ["Node.js", "Express", "REST APIs"],
    database: ["Supabase", "PostgreSQL", "MongoDB"],
    tools: ["Git", "GitHub", "Vite", "Vercel", "Figma"]
  }
};
