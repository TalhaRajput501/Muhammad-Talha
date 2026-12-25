'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Link from 'next/link'

const navItems = [
  { name: 'Home', id: 'home', href: '/#home' },
  { name: 'Projects', id: 'projects', href: '/#projects' },
  { name: 'About', id: 'about', href: '/#about' },
  { name: 'Skills', id: 'skills', href: '/#skills' },
  { name: 'Experience', id: 'experience', href: '/#experience' },
  { name: 'Contact', id: 'contact', href: '/#contact' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]

        if (visibleEntry) setActiveSection(visibleEntry.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5, 0.75] },
    )

    navItems.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const navigation = navItems.map((item) => (
    <Link
      key={item.name}
      href={item.href}
      onClick={() => {
        setActiveSection(item.id)
        setMenuOpen(false)
      }}
      aria-current={activeSection === item.id ? 'location' : undefined}
      className={`inline-flex min-h-11 items-center rounded-md px-3 py-2 text-sm transition-colors hover:text-primary ${activeSection === item.id ? 'text-primary' : 'text-text-secondary'}`}
    >
      {item.name}
    </Link>
  ))

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex min-h-[72px]  max-w-[1440px]  items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/#home" className="flex shrink-0 items-center gap-3" aria-label="Muhammad Talha, home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/50 font-mono text-sm font-semibold text-primary">MT</span>
          <span className="font-semibold text-foreground">Muhammad Talha</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navigation}
        </nav>

        <Link href="/#contact" className="hidden min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:inline-flex">
          Contact
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-border px-5 py-3 sm:px-8 lg:hidden">
          <div className="mx-auto flex  max-w-[1440px]  flex-col">{navigation}</div>
        </nav>
      )}
    </header>
  )
}