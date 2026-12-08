import { Link } from "react-router-dom";
import { ArrowUpRight, Github } from "lucide-react";

export interface CardProject {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  techStack: string[];
  image?: string;
  demoUrl?: string;
  githubUrl?: string;
}

export default function ProjectCard({ project }: { project: CardProject }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#1a1a19]">
      {project.image ? (
        <Link to={`/projects/${project.id}`} className="block border-b border-neutral-200 dark:border-neutral-800">
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </Link>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-wide text-emerald-700 dark:text-emerald-500">
          {project.category}
        </p>
        <h3 className="mt-2 text-xl font-semibold">
          <Link to={`/projects/${project.id}`} className="hover:underline">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {project.shortDescription}
        </p>
        <p className="mt-4 text-xs text-neutral-500">{project.techStack.join(" · ")}</p>
        <div className="mt-5 flex items-center gap-5 border-t border-neutral-100 pt-4 text-sm font-medium dark:border-neutral-800">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-700 hover:underline dark:text-emerald-500"
            >
              Live site <ArrowUpRight size={15} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-50"
            >
              <Github size={15} /> Code
            </a>
          )}
          <Link
            to={`/projects/${project.id}`}
            className="ml-auto text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-50"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
