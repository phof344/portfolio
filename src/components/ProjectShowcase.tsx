import { ExternalLink } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useCallback, useState } from 'react';
import { projects } from '../data/projects';
import type { ProjectCard } from '../types/portfolio';
import { ImageLightbox, ProjectCardThumb } from './ImageLightbox';

export function ProjectShowcase() {
  const [activeCard, setActiveCard] = useState<ProjectCard | null>(null);
  const close = useCallback(() => setActiveCard(null), []);

  return (
    <section id="projects" className="scroll-mt-20 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">Selected Work</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Projects built with real constraints
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            A focused selection of software projects spanning web development, desktop applications, and applied AI.
            Each project includes visuals and the technical decisions behind it.
          </p>
        </div>

        <div className="mt-12 space-y-14 sm:mt-14 sm:space-y-16">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="grid gap-8 border-t border-slate-200 pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-12"
            >
              <div className="lg:col-span-6">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {project.cards.map((card) => (
                    <ProjectCardThumb
                      key={card.id}
                      card={card}
                      onOpen={setActiveCard}
                      priority={index === 0}
                    />
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  Click a card to inspect the screenshot.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {project.year}
                  </p>
                  <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />
                  <p className="text-xs font-medium text-slate-500">{project.role}</p>
                </div>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-700 sm:text-base">{project.subtitle}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">{project.summary}</p>

                <ul className="mt-5 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                  >
                    <GitHubIcon width={15} height={15} />
                    Source Code
                  </a>
                  {!project.liveUrl && (
                    <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
                      Desktop app (no live web demo)
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ImageLightbox card={activeCard} onClose={close} />
    </section>
  );
}

