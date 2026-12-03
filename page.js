import Image from 'next/image'
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILLS } from '@/data/profile'
import { SiteHeader } from '@/components/SiteHeader'

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function BrowserFrame({ src, alt, className = '', priority = false }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-ink/10 bg-white shadow-2xl shadow-ink/20 dark:border-white/10 dark:bg-slate-900 ${className}`}>
      <div className="flex gap-1.5 border-b border-ink/10 px-3 py-2 dark:border-white/10" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </div>
      <Image src={src} alt={alt} width={960} height={600} priority={priority} sizes="(min-width: 1024px) 40vw, 90vw" className="block h-auto w-full" />
    </div>
  )
}

function ProjectCard({ project, large }) {
  const { name, kind, image, summary, tags, live, code } = project
  const shot = (
    <Image
      src={image}
      alt=""
      width={960}
      height={600}
      sizes={large ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 100vw'}
      className="block h-auto w-full"
    />
  )
  return (
    <article className="group flex h-full flex-col">
      {live ? (
        // The screenshot opens the live site too. It's hidden from screen readers and skipped by Tab
        // because the "View live site" button below does the same job.
        <a
          href={live}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="block overflow-hidden rounded-2xl border border-ink/10 bg-white transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900"
        >
          {shot}
        </a>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white dark:border-white/10 dark:bg-slate-900">{shot}</div>
      )}
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-accent dark:text-accent-bright">{kind}</p>
      <h3 className={`mt-1 font-bold text-ink dark:text-white ${large ? 'text-2xl' : 'text-xl'}`}>{name}</h3>
      <p className="mt-2 text-ink/75 dark:text-white/75">{summary}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
        {tags.map((t) => (
          <li key={t} className="rounded-full bg-ink/5 px-2.5 py-1 text-xs font-semibold text-ink/80 dark:bg-white/10 dark:text-white/85">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-5 text-sm font-semibold">
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2.5 text-white hover:bg-ink/85 dark:bg-white dark:text-ink dark:hover:bg-white/90"
          >
            View live site<span className="sr-only"> of {name} (opens in a new tab)</span>
            <ExternalIcon />
          </a>
        )}
        <a
          href={code}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border-2 border-ink/80 px-4 py-2 text-ink hover:bg-ink hover:text-white dark:border-white/80 dark:text-white dark:hover:bg-white dark:hover:text-ink"
        >
          View code<span className="sr-only"> for {name} on GitHub (opens in a new tab)</span>
          <ExternalIcon />
        </a>
      </div>
    </article>
  )
}

export default function Home() {
  const featured = PROJECTS.filter((p) => p.featured)
  const more = PROJECTS.filter((p) => !p.featured)

  return (
    <div id="top" className="min-h-dvh bg-paper text-ink dark:bg-ink dark:text-white">
      <a href="#main" className="sr-only z-50 rounded-lg bg-ink px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 dark:bg-white dark:text-ink">
        Skip to main content
      </a>
      <SiteHeader name={PROFILE.name} />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        {/* Hero */}
        <section aria-labelledby="hero-h" className="overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-3 py-1 text-sm font-medium text-ink/80 dark:border-white/15 dark:bg-white/5 dark:text-white/80">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Open to frontend roles · {PROFILE.location}
              </p>
              <h1 id="hero-h" className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
                {PROFILE.name}
                <span className="mt-3 block text-3xl font-semibold text-ink/70 sm:text-4xl dark:text-white/70">
                  {PROFILE.title} who builds for <span className="text-accent dark:text-accent-bright">everyone</span>.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80 dark:text-white/80">{PROFILE.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#work" className="rounded-xl bg-ink px-6 py-3 font-semibold text-white hover:bg-ink/85 dark:bg-white dark:text-ink dark:hover:bg-white/90">
                  See my work
                </a>
                <a
                  href={PROFILE.cv}
                  download
                  className="rounded-xl border-2 border-ink px-6 py-2.5 font-semibold text-ink hover:bg-ink hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-ink"
                >
                  Download CV <span className="sr-only">(PDF)</span>
                </a>
              </div>
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-ink/15 pt-6 dark:border-white/15">
                {PROFILE.stats.map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1 text-sm text-ink/70 dark:text-white/70">{label}</dt>
                    <dd className="font-display text-3xl font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none" aria-hidden="true">
              <div className="absolute -right-10 -top-10 h-72 w-72 rounded-full bg-orange-300/50 blur-3xl dark:bg-orange-500/20" />
              <BrowserFrame src="/projects/store.webp" alt="" className="relative w-[82%] rotate-[-3deg]" priority />
              <BrowserFrame src="/projects/kanban.webp" alt="" className="relative -mt-[38%] ml-auto w-[72%] rotate-[2deg]" priority />
              <BrowserFrame src="/projects/chat.webp" alt="" className="relative -mt-[24%] ml-[6%] w-[58%] rotate-[-1deg]" />
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" aria-labelledby="work-h" className="border-t border-ink/10 bg-white py-20 dark:border-white/10 dark:bg-slate-950">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 id="work-h" className="text-4xl font-bold tracking-tight">Selected work</h2>
            <p className="mt-3 max-w-2xl text-lg text-ink/75 dark:text-white/75">
              Eight apps built with Next.js, React and Tailwind CSS. Each is responsive, works with a keyboard and screen reader, and has zero automated
              accessibility violations.
            </p>
            <ul className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
              {featured.map((p) => (
                <li key={p.slug} className="flex">
                  <ProjectCard project={p} large />
                </li>
              ))}
            </ul>
            <h3 className="mt-20 text-2xl font-bold">More projects</h3>
            <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {more.map((p) => (
                <li key={p.slug} className="flex">
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* About + skills */}
        <section id="about" aria-labelledby="about-h" className="py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <h2 id="about-h" className="text-4xl font-bold tracking-tight">About me</h2>
              {PROFILE.about.map((para) => (
                <p key={para.slice(0, 20)} className="mt-5 text-lg leading-relaxed text-ink/80 dark:text-white/80">
                  {para}
                </p>
              ))}
              <h3 className="mt-10 text-xl font-bold">Education</h3>
              <ul className="mt-3 divide-y divide-ink/10 dark:divide-white/10">
                {EDUCATION.map(([school, degree, when]) => (
                  <li key={school} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
                    <span>
                      <span className="font-semibold">{school}</span>
                      <span className="text-ink/70 dark:text-white/70"> · {degree}</span>
                    </span>
                    <span className="text-sm text-ink/70 dark:text-white/70">{when}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold lg:mt-3">Skills</h3>
              <dl className="mt-4 space-y-6">
                {SKILLS.map(([group, items]) => (
                  <div key={group}>
                    <dt className="text-sm font-semibold uppercase tracking-wide text-accent dark:text-accent-bright">{group}</dt>
                    <dd className="mt-2">
                      <ul className="flex flex-wrap gap-2">
                        {items.map((s) => (
                          <li key={s} className="rounded-lg border border-ink/15 bg-white px-3 py-1.5 text-sm font-medium dark:border-white/15 dark:bg-white/5">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" aria-labelledby="exp-h" className="border-t border-ink/10 bg-white py-20 dark:border-white/10 dark:bg-slate-950">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 id="exp-h" className="text-4xl font-bold tracking-tight">Experience</h2>
            <ol className="mt-10 space-y-12 border-l-2 border-ink/15 pl-6 sm:pl-10 dark:border-white/15">
              {EXPERIENCE.map((job) => (
                <li key={job.company} className="relative">
                  <span className="absolute -left-[33px] top-2 h-4 w-4 rounded-full border-4 border-white bg-accent sm:-left-[49px] dark:border-slate-950 dark:bg-accent-bright" aria-hidden="true" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-2xl font-bold">
                      {job.role} <span className="text-ink/60 dark:text-white/60">at</span> {job.company}
                    </h3>
                    <p className="text-sm font-semibold text-ink/70 dark:text-white/70">{job.period}</p>
                  </div>
                  <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-ink/80 marker:text-accent dark:text-white/80 dark:marker:text-accent-bright">
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-h" className="bg-ink py-20 text-white dark:bg-black">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 id="contact-h" className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              Let’s build something people <span className="text-accent-bright">enjoy using</span>.
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">
              I’m open to frontend and full-stack-leaning roles, remote or in Lagos. The quickest way to reach me is email.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${PROFILE.email}`} className="rounded-xl bg-accent-bright px-6 py-3 font-semibold text-ink hover:bg-orange-300">
                Email me
              </a>
              <a href={PROFILE.linkedin} className="rounded-xl border-2 border-white/80 px-6 py-2.5 font-semibold hover:bg-white hover:text-ink">
                LinkedIn
              </a>
              <a href={PROFILE.github} className="rounded-xl border-2 border-white/80 px-6 py-2.5 font-semibold hover:bg-white hover:text-ink">
                GitHub
              </a>
            </div>
            <p className="mt-6 text-white/80">
              <span className="sr-only">Email address: </span>
              {PROFILE.email}
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-ink px-5 pb-10 text-sm text-white/70 sm:px-8 dark:bg-black">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-white/15 pt-6 sm:flex-row sm:justify-between">
          <p>© {PROFILE.fullName}</p>
          <p>Built with Next.js and Tailwind CSS · Hosted on Vercel</p>
        </div>
      </footer>
    </div>
  )
}
