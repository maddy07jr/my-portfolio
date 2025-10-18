'use client'

import Link from 'next/link'
import { motion, Variants } from 'framer-motion'
import type { ResumeData } from '@/content/resume'

/* ---------- animation --------- */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}
const stagger = (gap = 0.08): Variants => ({ show: { transition: { staggerChildren: gap } } })

/* ---------- page ui ----------- */
export default function ResumeClient({ resume }: { resume: ResumeData }) {
  return (
    <main className="flex justify-center">
      <section className="w-full max-w-5xl px-4 sm:px-6 md:px-8 py-12 md:py-16">
        {/* Header */}
        <motion.header initial="hidden" animate="show" variants={stagger()} className="mb-12 text-center">
          <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-bold tracking-tight">
            {resume.name}
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-2 text-lg text-slate-600 dark:text-slate-300">
            {resume.title}
            {resume.location ? ` • ${resume.location}` : ''}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-4 flex flex-col sm:flex-row justify-center gap-3 text-sm text-slate-500"
          >
            <a className="underline" href={`mailto:${resume.links.email}`}>{resume.links.email}</a>
            {resume.links.phone && <span className="opacity-75">{resume.links.phone}</span>}
            {resume.links.github && (
              <a className="underline" href={resume.links.github} target="_blank" rel="noreferrer">GitHub</a>
            )}
            {resume.links.linkedin && (
              <a className="underline" href={resume.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            )}
            {resume.links.website && (
              <a className="underline" href={resume.links.website} target="_blank" rel="noreferrer">Website</a>
            )}
          </motion.div>
        </motion.header>

        {/* Summary */}
        <Section title="Summary">
          <p className="leading-relaxed text-slate-700 dark:text-slate-300">{resume.summary}</p>
        </Section>

        {/* Skills */}
        <Section title="Skills" staggered>
          <div className="grid gap-3 md:grid-cols-2">
            {resume.skills.map((g) => (
              <Card key={g.category}>
                <p className="text-sm font-medium">{g.category}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800">
                      {s}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section title="Experience" staggered>
          <div className="space-y-6">
            {resume.experience.map((job) => (
              <Card key={`${job.company}-${job.role}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">
                    {job.role} — <span className="text-brand">{job.company}</span>
                  </h3>
                  <p className="text-sm text-slate-500">{job.start} – {job.end}</p>
                </div>
                {job.location && <p className="text-sm text-slate-500">{job.location}</p>}
                <ul className="mt-3 space-y-2 list-disc pl-5">
                  {job.bullets.map((b, i) => <li key={i} className="text-sm leading-relaxed">{b}</li>)}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        {/* Projects */}
        {!!resume.projects?.length && (
          <Section title="Selected Projects" staggered>
            <div className="space-y-6">
              {resume.projects.map((p) => (
                <Card key={p.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold">{p.name}</h3>
                    {p.period && <p className="text-sm text-slate-500">{p.period}</p>}
                  </div>
                  <ul className="mt-2 list-disc pl-5 space-y-1">
                    {p.bullets.map((b, i) => <li key={i} className="text-sm">{b}</li>)}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tech?.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800">{t}</span>
                    ))}
                    {p.link && <a className="text-sm underline" href={p.link} target="_blank" rel="noreferrer">Link</a>}
                  </div>
                </Card>
              ))}
            </div>
          </Section>
        )}

        {/* Education & Certifications */}
        <Section title="Education & Certifications" staggered>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <h3 className="font-semibold">Education</h3>
              <div className="mt-2 space-y-3">
                {resume.education.map((e) => (
                  <div key={`${e.school}-${e.degree}`}>
                    <p>{e.degree}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{e.school}</p>
                    <p className="text-xs text-slate-500">{e.start} – {e.end}</p>
                    {!!e.details?.length && (
                      <ul className="mt-2 list-disc pl-5 text-sm space-y-1">
                        {e.details.map((d, i) => <li key={i}>{d}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold">Certifications</h3>
              <ul className="mt-2 space-y-2">
                {!!resume.certifications?.length
                  ? resume.certifications.map((c, i) => (
                      <li key={i} className="text-sm">
                        <span className="font-medium">{c.name}</span>
                        <span className="text-slate-500"> {['•', c.issuer, c.year].filter(Boolean).join(' ')}</span>
                      </li>
                    ))
                  : <li className="text-sm text-slate-500">—</li>}
              </ul>
            </Card>
          </div>
        </Section>

        {/* Publications / Awards / Volunteering */}
        {!!resume.publications?.length && (
          <Section title="Publications">
            <ul className="list-disc pl-5 space-y-2">
              {resume.publications.map((p, i) => (
                <li key={i} className="text-sm">
                  <span className="font-medium">{p.title}</span>
                  {p.venue && <span className="text-slate-500"> — {p.venue}</span>}
                  {p.year && <span className="text-slate-500"> ({p.year})</span>}
                  {p.link && <> · <a className="underline" href={p.link} target="_blank" rel="noreferrer">link</a></>}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {!!resume.awards?.length && (
          <Section title="Awards">
            <ul className="list-disc pl-5 space-y-2">
              {resume.awards.map((a, i) => (
                <li key={i} className="text-sm">
                  <span className="font-medium">{a.title}</span>
                  <span className="text-slate-500"> {['•', a.org, a.year].filter(Boolean).join(' ')}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {!!resume.volunteering?.length && (
          <Section title="Volunteering">
            <div className="space-y-4">
              {resume.volunteering.map((v, i) => (
                <Card key={i}>
                  <p className="font-medium">{v.org}</p>
                  {v.role && <p className="text-sm">{v.role}</p>}
                  {v.years && <p className="text-xs text-slate-500">{v.years}</p>}
                  {!!v.bullets?.length && (
                    <ul className="mt-2 list-disc pl-5 text-sm space-y-1">
                      {v.bullets.map((b, j) => <li key={j}>{b}</li>)}
                    </ul>
                  )}
                </Card>
              ))}
            </div>
          </Section>
        )}

        {/* CTA */}
        <Section>
          <div className="rounded-2xl border border-slate-200/40 dark:border-slate-700/40 bg-white/60 dark:bg-slate-900/40 shadow-sm p-8 text-center">
            <h2 className="text-lg md:text-xl font-semibold">Available for new opportunities</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Let’s talk about how I can help your team.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <Link href="/contact" className="px-4 py-2 rounded-xl bg-brand text-white">Contact</Link>
              {resume.links.linkedin && (
                <a href={resume.links.linkedin} className="px-4 py-2 rounded-xl border" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </Section>
      </section>
    </main>
  )
}

/* ---------- helpers ---------- */
function Section({
  title,
  children,
  staggered = false,
}: { title?: string; children: React.ReactNode; staggered?: boolean }) {
  const content = (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggered ? stagger(0.08) : fadeUp}
    >
      {title && <h2 className="text-xl font-semibold">{title}</h2>}
      <div className={title ? 'mt-4' : ''}>{children}</div>
    </motion.div>
  )
  return <section className="mt-14 first:mt-0">{content}</section>
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={fadeUp}
      className="rounded-xl border border-slate-200/40 dark:border-slate-700/40 bg-white/60 dark:bg-slate-900/40 shadow-sm p-6 transition-all hover:shadow-md hover:scale-[1.01]"
    >
      {children}
    </motion.div>
  )
}
