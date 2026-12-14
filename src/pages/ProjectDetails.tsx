import { Link, useParams } from "react-router-dom";
import Reviews from "../components/Reviews";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { cmsData } from "../data/cms";
import { useProjects } from "../lib/projects";
import SEO from "../components/SEO";

type DetailProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tags: string[];
  image?: string;
  gallery?: { src: string; label: string }[];
  demoUrl?: string;
  githubUrl?: string;
  status?: string;
  stats?: { label: string; value: string }[];
};

function buildProjects(projects: ReturnType<typeof useProjects>): DetailProject[] {
 return [
  ...projects.map((p) => {
    const c = cmsData.projects.find((x) => x.slug === p.id);
    return {
      slug: p.id,
      title: c?.title ?? p.title,
      category: p.category,
      description: c?.description ?? p.shortDescription,
      longDescription: c?.longDescription ?? p.fullDescription,
      tags: c?.tags ?? p.techStack,
      image: p.image,
      gallery: p.gallery,
      demoUrl: c?.demoUrl || p.demoUrl || undefined,
      githubUrl: c?.githubUrl || p.githubUrl || undefined,
      status: c?.status,
      stats: c?.stats,
    };
  }),
  ...cmsData.projects
    .filter((c) => !projects.some((p) => p.id === c.slug))
    .map((c) => ({
      slug: c.slug,
      title: c.title,
      category: c.stats?.find((x) => x.label === "Type")?.value ?? "Project",
      description: c.description,
      longDescription: c.longDescription ?? c.description,
      tags: c.tags,
      image: c.image,
      demoUrl: c.demoUrl || undefined,
      githubUrl: c.githubUrl || undefined,
      status: c.status,
      stats: c.stats,
    })),
 ];
}

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const reduce = useReducedMotion();
  const allProjects = buildProjects(useProjects());
  const project = allProjects.find((p) => p.slug === slug);

  const rise = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: {
      duration: 0.55,
      delay: i * 0.07,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  if (!project) {
    return (
      <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-5">
        <SEO title="Project not found" name="Aiman Uddin Siam" noindex />
        <section className="px-2 pt-36 pb-32 sm:px-4">
          <p className="mono-label text-orange-dark">— 404</p>
          <h1 className="mt-4 text-6xl font-bold tracking-[-0.04em] sm:text-7xl">
            Project not found
          </h1>
          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
          >
            Back to all work
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
              <ArrowLeft className="h-4 w-4" />
            </span>
          </Link>
        </section>
      </div>
    );
  }

  const idx = allProjects.findIndex((p) => p.slug === project.slug);
  const next = allProjects[(idx + 1) % allProjects.length];
  const category = project.category;
  const image = project.image;
  const nextImage = next.image;
  /* Lead = first sentence of the project's own long description, bullets =
     the remaining sentences — nothing invented, nothing repeated. */
  const sentences = project.longDescription
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const longText = sentences[0] ?? project.description;
  const features = sentences.slice(1);

  const meta: { label: string; value: string }[] = [
    { label: "Category", value: category },
    ...(project.status ? [{ label: "Status", value: project.status }] : []),
    { label: "Stack", value: project.tags.join(" · ") },
    ...(project.stats ?? [])
      .filter((s) => s.label !== "Type")
      .map((s) => ({ label: s.label, value: s.value })),
    {
      label: "Project",
      value: `${String(idx + 1).padStart(2, "0")} / ${String(allProjects.length).padStart(2, "0")}`,
    },
  ];

  return (
    <article className="mx-auto w-full max-w-[1440px] px-3 sm:px-5">
      <SEO title={project.title} description={project.description} name="Aiman Uddin Siam" image={project.image} />
      <section className="px-2 pt-28 pb-24 sm:px-4 sm:pt-36 sm:pb-32">
        {/* ---------- Back + title ---------- */}
        <motion.div {...rise(0)}>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-cream-light py-1.5 pr-5 pl-1.5 text-sm font-medium transition-colors hover:border-ink/40"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white">
              <ArrowLeft className="h-4 w-4" />
            </span>
            All work
          </Link>

          <p className="mono-label mt-12 text-orange-dark">
            — {category}
            {project.status ? ` · ${project.status}` : ""}
          </p>
          <h1 className="mt-3 text-[clamp(3.2rem,11vw,9.5rem)] leading-[0.92] font-bold tracking-[-0.04em] break-words">
            {project.title}
          </h1>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-2xl text-xl leading-relaxed text-ink/85 sm:text-2xl sm:leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                >
                  View live site
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-cream-light px-5 py-2.5 text-sm font-medium transition-colors hover:border-orange hover:text-orange"
                >
                  <Github size={15} /> View code
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* ---------- Meta rows ---------- */}
        <motion.dl
          {...rise(1)}
          className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {meta.map((m, i) => (
            <div
              key={m.label}
              className={`border-b border-line py-5 pr-6 ${
                i % 2 === 0 && i < meta.length - 1 ? "sm:border-r" : ""
              } ${i % 4 !== 3 && i < meta.length - 1 ? "lg:border-r" : "lg:border-r-0"}`}
            >
              <dt className="mono-label text-grey">{m.label}</dt>
              <dd className="mt-2 font-medium tracking-tight">{m.value}</dd>
            </div>
          ))}
        </motion.dl>

        {/* ---------- Hero image ---------- */}
        <motion.div {...rise(2)} className="mt-12 overflow-hidden rounded-[2rem] bg-beige p-2.5 sm:p-3">
          {image ? (
            <motion.img
              src={image}
              alt={`${project.title} screenshot`}
              initial={reduce ? false : { scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="aspect-[16/10] w-full rounded-3xl object-cover object-top"
            />
          ) : (
            <div className="flex aspect-[16/8] items-center justify-center rounded-3xl bg-orange">
              <span className="px-6 text-center text-5xl font-bold tracking-[-0.03em] text-white uppercase sm:text-7xl">
                {project.title}
              </span>
            </div>
          )}
        </motion.div>

        {/* ---------- About + features ---------- */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <motion.div {...rise(0)}>
            <p className="mono-label text-orange-dark">— About this project</p>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
              What it does
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line bg-cream-light px-3.5 py-1.5 text-[13px] font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div {...rise(1)}>
            <p className="text-lg leading-relaxed text-ink/85">{longText}</p>
            {features.length > 0 && (
              <ul className="mt-10 border-t border-line">
                {features.map((f, i) => (
                  <li
                    key={i}
                    className="flex gap-5 border-b border-line py-4 leading-relaxed text-ink/85"
                  >
                    <span className="font-mono text-xs text-orange-dark">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>

        {/* ---------- Screens: more scenes from inside the project ---------- */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-20">
            <motion.div {...rise(0)}>
              <p className="mono-label text-orange-dark">— Screens</p>
              <h2 className="mt-3 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
                Inside {project.title}
              </h2>
            </motion.div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((g, i) => (
                <motion.figure
                  key={g.src}
                  {...rise(i)}
                  className="overflow-hidden rounded-[2rem] bg-beige p-2.5"
                >
                  <img
                    src={g.src}
                    alt={`${project.title} — ${g.label}`}
                    loading="lazy"
                    className="aspect-[8/5] w-full rounded-3xl object-cover"
                  />
                  <figcaption className="mono-label px-3 pt-4 pb-2 text-grey">
                    {String(i + 2).padStart(2, "0")} · {g.label}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        )}

        <Reviews projectSlug={project.slug} />

        {/* ---------- Next project ---------- */}
        <motion.div {...rise(0)}>
          <Link
            to={`/projects/${next.slug}`}
            data-cursor-label="View project"
            aria-label={`${next.title} — view project`}
            className="group mt-24 block overflow-hidden rounded-[2rem] bg-ink text-white"
          >
            <div className="grid items-stretch md:grid-cols-[1.2fr_1fr]">
              <div className="flex flex-col justify-between gap-10 px-7 py-10 sm:px-10 sm:py-12">
                <p className="mono-label text-orange">Next project →</p>
                <div>
                  <p className="text-5xl font-bold tracking-[-0.04em] break-words transition-transform duration-300 group-hover:translate-x-1.5 sm:text-7xl">
                    {next.title}
                  </p>
                  <p className="mt-3 max-w-md leading-relaxed text-white/70">
                    {next.description}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-sm font-medium text-ink">
                    View project
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange text-white transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
              </div>
              <div className="relative min-h-56 overflow-hidden p-3 md:min-h-full">
                {nextImage ? (
                  <img
                    src={nextImage}
                    alt={`${next.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full rounded-3xl object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-3xl bg-orange">
                    <span className="px-6 text-center text-4xl font-bold tracking-[-0.03em] uppercase">
                      {next.title}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Link>
        </motion.div>
      </section>
    </article>
  );
}
