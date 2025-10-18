const stacks = [
  'TypeScript',
  'Next.js',
  'React',
  'Tailwind CSS',
  'Node.js',
  'Prisma',
  'PostgreSQL',
  'Cloudflare',
  'Vercel',
]

export default function TechStack() {
  return (
    <section className="container py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">Tech Stack</h2>
      <ul className="mt-6 flex flex-wrap gap-2">
        {stacks.map((s) => (
          <li key={s} className="px-3 py-1 rounded-full border text-sm">
            {s}
          </li>
        ))}
      </ul>
    </section>
  )
}
