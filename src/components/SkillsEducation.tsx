import { education, skillGroups } from '../data/projects';

export function SkillsEducation() {
  return (
    <section id="skills-education" className="scroll-mt-20 border-b border-slate-200 bg-slate-50/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">Skills</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Technical foundation
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
              Tools and concepts I use to build and ship projects across web, desktop, and applied AI contexts.
            </p>

            <div className="mt-8 space-y-5">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <h3 className="text-sm font-semibold text-slate-900">{group.label}</h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
              Education & Context
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Grounded in CS fundamentals
            </h2>

            <div className="mt-8 space-y-5">
              {education.map((item) => (
                <div
                  key={item.degree}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-slate-900">{item.degree}</h3>
                      <p className="mt-1 text-sm font-medium text-slate-600">{item.school}</p>
                    </div>
                    <p className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {item.period}
                    </p>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex gap-3 text-sm leading-6 text-slate-700">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="text-base font-semibold tracking-tight text-slate-900">
                  What I bring to an internship
                </h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {[
                    'Comfort moving between frontend, backend, and desktop workflows',
                    'Ability to explain technical decisions clearly',
                    'Practical experience building from problem to working prototype',
                    'Habit of testing, iterating, and documenting work',
                  ].map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-slate-700">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
