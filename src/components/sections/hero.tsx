'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="container py-24">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold tracking-tight"
      >
        Hi, I’m <span className="text-brand">MS</span>.
      </motion.h1>
      <p className="mt-6 max-w-2xl text-slate-600 dark:text-slate-300">
        LY3000 PRii
      </p>
      <div className="mt-8 flex gap-3">
        <a href="#projects" className="px-4 py-2 rounded-xl bg-brand text-white">
          View Projects
        </a>
        <a href="/resume.pdf" className="px-4 py-2 rounded-xl border">
          Download Résumé
        </a>
      </div>
    </section>
  )
}
