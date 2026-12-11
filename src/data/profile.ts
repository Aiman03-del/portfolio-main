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
      id: "jr-sportswear",
      title: "JR Sportswear",
      category: "E-commerce store",
      shortDescription: "A full online jersey store with a custom jersey builder, cart, order tracking and admin and staff panels.",
      fullDescription: "JR Sportswear is an e-commerce store for football jerseys — club, national team and retro collections with search, filters, sizes and player and fan versions. Customers get accounts, a cart and wishlist, cash-on-delivery and bKash checkout, coupons and order tracking. A custom jersey builder lets buyers upload their own design, and the admin and staff panels manage products, orders, customers, FAQs and store settings.",
      techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      image: "/projects/jr-sportswear.jpg",
      demoUrl: "https://jr-sportswear.vercel.app/",
      githubUrl: "https://github.com/Aiman03-del/JR-Sportswear",
      featured: true
    },
    {
      id: "freshhire",
      title: "FreshHire",
      category: "Job board",
      shortDescription: "A job board that only lists junior, intern and entry-level remote jobs, so freshers do not have to filter out senior roles themselves.",
      fullDescription: "FreshHire pulls junior, intern and entry-level remote jobs from six job boards and refreshes the list every five minutes. It has search and filters for date, salary and tags, user accounts with saved jobs and email alerts, employer job posting with admin approval, and an Easy Apply flow where applicants send their CV through the site.",
      techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      image: "/projects/freshhire.jpg",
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
      image: "/projects/cineorbit.jpg",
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
      image: "/projects/falcon-warriors.jpg",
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
      image: "/projects/wavvy.jpg",
      demoUrl: "https://wavvyapp.vercel.app/",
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
      image: "/projects/aimanos.jpg",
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
      image: "/projects/avihire.jpg",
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
      image: "/projects/brainiacs.jpg",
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
      image: "/projects/resumly.jpg",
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
      image: "/projects/fourier.webp",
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
      image: "/projects/glowify.jpg",
      demoUrl: "https://glowify-phi.vercel.app",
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
      image: "/projects/l-or-sombre.webp",
      demoUrl: "https://l-or-sombre.vercel.app",
      githubUrl: "https://github.com/Aiman03-del/L-OR-SOMBRE",
      featured: false
    },
    {
      id: "healers",
      title: "Healers",
      category: "Music streaming app",
      shortDescription: "A music streaming app with playlists, trending tracks and search.",
      fullDescription: "Healers is a music streaming app with trending playlists, new releases, song and artist search, and a dark player-style interface.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/healers.webp",
      demoUrl: "https://healers1.netlify.app",
      githubUrl: "https://github.com/Aiman03-del/Healers",
      featured: false
    },
    {
      id: "noir-expresso",
      title: "Noir Expresso",
      category: "Brand website",
      shortDescription: "A landing page for a coffee brand.",
      fullDescription: "A coffee brand landing page with a dark theme, product showcase and menu sections.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/noir-expresso.webp",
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
