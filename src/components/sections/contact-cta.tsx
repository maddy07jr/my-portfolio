export default function ContactCta() {
  return (
    <section className="container py-16">
      <div className="rounded-2xl border p-8 md:p-12 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold">Let’s build something great.</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Available for freelance and full-time roles.
        </p>
        <a href="/contact" className="inline-block mt-6 px-4 py-2 rounded-xl bg-brand text-white">
          Contact Me
        </a>
      </div>
    </section>
  )
}
