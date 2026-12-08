import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { profileData } from "../data/profile";
import ProjectCard from "./ProjectCard";

export default function ProjectsShowcase() {
  const projects = profileData.projects.filter((p) => p.featured);

  return (
    <section id="projects" className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Projects</h2>
            <p className="mt-2 max-w-xl text-neutral-600 dark:text-neutral-400">
              Things I have built and put online. Each one is live — open it and try it.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-500"
          >
            All projects <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
