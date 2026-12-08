import { profileData } from "../data/profile";

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <h2 className="mb-10 text-2xl font-semibold">Experience</h2>
        <div className="space-y-10">
          {profileData.experience.map((exp) => (
            <div key={exp.id} className="grid gap-2 md:grid-cols-[180px_1fr] md:gap-10">
              <p className="text-sm text-neutral-500">{exp.duration}</p>
              <div>
                <h3 className="text-lg font-semibold">
                  {exp.role}
                  <span className="font-normal text-neutral-500"> · {exp.company}</span>
                </h3>
                <p className="mt-1 text-sm text-neutral-500">{exp.location}</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {exp.description}
                </p>
                {exp.keyResponsibilities.length > 0 && (
                  <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {exp.keyResponsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {exp.techStack.length > 0 && (
                  <p className="mt-3 text-sm text-neutral-500">{exp.techStack.join(" · ")}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
