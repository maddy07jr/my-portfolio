'use client'
import Link from 'next/link'
import ThemeToggle from './theme-toggle'          

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/70 dark:bg-slate-950/70 backdrop-blur border-b border-slate-200/50 dark:border-slate-800">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="font-semibold tracking-tight">Your Name</Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/projects" className="hover:underline">Projects</Link>
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
          <Link href="/resume" className="hover:underline">Résumé</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
