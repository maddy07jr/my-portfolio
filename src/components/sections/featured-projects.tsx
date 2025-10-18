import Image from 'next/image'
import projects from '@/content/projects.json'

export default function FeaturedProjects() {
  return (
    <section id="projects" className="container py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">Featured Projects</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 6).map((p) => (
          <a
            key={p.slug}
            href={`/projects#${p.slug}`}
            className="group rounded-2xl overflow-hidden border hover:shadow-lg transition"
          >
            <div className="relative aspect-video">
              <Image src={p.cover} alt={p.title} fill className="object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold group-hover:underline">{p.title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                {p.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s: string) => (
                  <span
                    key={s}
                    className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
