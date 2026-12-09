import { ArrowDown, FileText, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { profile } from '../data/projects';

export function Hero() {
  return (
    <section id="top" className="relative scroll-mt-20 border-b border-slate-200 bg-slate-50/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-20 lg:pt-36">
        <div className="lg:col-span-8">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium tracking-wide text-sky-800">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500" aria-hidden="true" />
            Open to internship opportunities
          </p>
          <p className="mb-3 text-sm font-medium tracking-wide text-slate-500 sm:text-base">
            {profile.role}
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
            >
              View Projects
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
            >
              <FileText size={16} aria-hidden="true" />
              Resume (PDF)
            </a>
          </div>
        </div>

        <div className="lg:col-span-4 lg:flex lg:items-end lg:justify-end">
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Quick Links
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center gap-3 rounded-md px-1 py-1 text-sm text-slate-700 transition-colors hover:text-slate-950"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 group-hover:border-slate-300 group-hover:bg-white">
                    <GitHubIcon width={16} height={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium">GitHub</span>
                    <span className="block truncate text-xs text-slate-500">Projects & source code</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center gap-3 rounded-md px-1 py-1 text-sm text-slate-700 transition-colors hover:text-slate-950"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 group-hover:border-slate-300 group-hover:bg-white">
                    <LinkedInIcon width={16} height={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium">LinkedIn</span>
                    <span className="block truncate text-xs text-slate-500">Professional profile</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3 rounded-md px-1 py-1 text-sm text-slate-700 transition-colors hover:text-slate-950"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 group-hover:border-slate-300 group-hover:bg-white">
                    <Mail size={16} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium">Email</span>
                    <span className="block truncate text-xs text-slate-500">{profile.email}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

