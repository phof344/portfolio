import { FileText, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { about, profile } from '../data/projects';

// Computed once at module load instead of during render.
const currentYear = new Date().getFullYear();

export function ContactFooter() {
  return (
    <section id="about-contact" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">About & Contact</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {about.heading}
            </h2>
            <div className="mt-5 space-y-4">
              {about.body.map((paragraph) => (
                <p key={paragraph} className="text-base leading-7 text-slate-600">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Let&apos;s connect</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                I&apos;m currently looking for a Computer Science internship where I can contribute, learn fast, and build reliable software with a team.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                >
                  <FileText size={16} aria-hidden="true" />
                  Download Resume
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                >
                  <Mail size={16} aria-hidden="true" />
                  Email Me
                </a>
              </div>

              <ul className="mt-6 space-y-3">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex items-center gap-3 text-sm text-slate-700 hover:text-slate-950"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 group-hover:border-slate-300">
                      <Mail size={16} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-medium uppercase tracking-wide text-slate-500">Email</span>
                      <span className="block">{profile.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-3 text-sm text-slate-700 hover:text-slate-950"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 group-hover:border-slate-300">
                      <GitHubIcon width={16} height={16} />
                    </span>
                    <span>
                      <span className="block text-xs font-medium uppercase tracking-wide text-slate-500">GitHub</span>
                      <span className="block break-all">{profile.github.replace('https://', '')}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-3 text-sm text-slate-700 hover:text-slate-950"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 group-hover:border-slate-300">
                      <LinkedInIcon width={16} height={16} />
                    </span>
                    <span>
                      <span className="block text-xs font-medium uppercase tracking-wide text-slate-500">LinkedIn</span>
                      <span className="block break-all">{profile.linkedin.replace('https://', '').replace('www.', '')}</span>
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-700">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600">
                    <MapPin size={16} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wide text-slate-500">Location</span>
                    <span className="block">{profile.location}</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mx-auto max-w-md lg:ml-auto lg:mr-0">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                <div className="aspect-[4/5] w-full bg-slate-200">
                  <img
                    src={profile.portrait}
                    alt={profile.portraitAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4 border-t border-slate-200 pt-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{profile.name}</p>
                  <p className="mt-1 text-sm text-slate-600">{profile.role}</p>
                </div>
                <p className="text-xs text-slate-500">Philippines</p>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-14 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            © {currentYear} {profile.name}. Built with React, TypeScript, and Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm text-slate-500 transition-colors hover:text-slate-900"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm text-slate-500 transition-colors hover:text-slate-900"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-sm text-slate-500 transition-colors hover:text-slate-900"
            >
              Email
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}

