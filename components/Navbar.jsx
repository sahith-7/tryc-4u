'use client'
/**
 * NAVBAR
 * ──────
 * TO UPDATE NAV LINKS: edit the NAV array below
 * TO UPDATE YOUR NUMBER: change WA_NUMBER
 */
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react'

const WA_NUMBER = '918919439355'

// ── Main navigation links ─────────────────────────────────────────────
const NAV = [
  { label: 'Home',       href: '/' },
  { label: 'Workshops',  href: '/workshops' },
  { label: 'Projects',   href: '/projects' },
  {
    label: 'Services',
    href: '#',
    dropdown: [
      { label: 'Freelance Websites',   href: '/freelance',  desc: 'Gym, restaurant, coaching & more' },
      { label: 'Student Guidance',     href: '/guidance',   desc: 'Hackathon, resume, career' },
      { label: 'AI Integration',       href: '/ai',         desc: 'Add AI to your existing app' },
      { label: 'AI Advertisements',    href: '/ai#ai-ads',  desc: 'Reach 1,200+ visitors monthly' },
    ],
  },
  { label: 'Videos',     href: '/videos' },
  { label: 'Contact',    href: '/#contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [dropdown,  setDropdown]  = useState(false)
  const [dark,      setDark]      = useState(false)
  const pathname = usePathname()

  // Persist dark mode preference
  useEffect(() => {
    const saved = localStorage.getItem('tryc-dark')
    if (saved === 'true') { setDark(true); document.documentElement.classList.add('dark') }
  }, [])

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('tryc-dark', String(next))
  }

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const isActive = (href) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'var(--bg-white)' : 'transparent',
          borderBottom: scrolled ? '1px solid var(--border)' : 'none',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.04)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center
                             text-white font-bold text-sm transition-transform group-hover:scale-105">T</span>
            <span className="font-heading font-bold text-lg tracking-tight"
              style={{ color: 'var(--text-primary)' }}>
              TRY<span className="text-orange-500">-C</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV.map(item => (
              <li key={item.label} className="relative">
                {item.dropdown ? (
                  // Dropdown item
                  <div
                    onMouseEnter={() => setDropdown(true)}
                    onMouseLeave={() => setDropdown(false)}
                  >
                    <button
                      className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.label}
                      <ChevronDown size={13} className={`transition-transform duration-200 ${dropdown ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown panel */}
                    {dropdown && (
                      <div className="absolute top-full left-0 pt-2 w-60 z-50">
                        <div className="rounded-xl shadow-card-hover overflow-hidden border"
                          style={{ background: 'var(--bg-white)', borderColor: 'var(--border)' }}>
                          {item.dropdown.map(d => (
                            <Link key={d.href} href={d.href}
                              className="flex flex-col px-4 py-3 transition-colors duration-150 hover:bg-orange-50"
                              onClick={() => setDropdown(false)}>
                              <span className="text-sm font-semibold"
                                style={{ color: 'var(--text-primary)' }}>{d.label}</span>
                              <span className="text-xs mt-0.5"
                                style={{ color: 'var(--text-tertiary)' }}>{d.desc}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  // Regular link
                  <Link href={item.href}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                    style={{
                      color: isActive(item.href) ? '#F47B20' : 'var(--text-secondary)',
                      background: isActive(item.href) ? '#FEF3EA' : 'transparent',
                    }}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Right side — dark toggle + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleDark}
              className="w-9 h-9 rounded-lg border flex items-center justify-center transition-all hover:border-orange-300"
              style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-secondary)' }}
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <a href={`https://wa.me/${WA_NUMBER}?text=Hi%20Sahith%21%20I%20want%20to%20book%20a%20workshop%20for%20my%20college.%20Please%20share%20availability.`} target="_blank" rel="noreferrer"
              className="btn-primary text-sm px-5 py-2.5">
              Book Workshop
            </a>
          </div>

          {/* Mobile: dark toggle + hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <button onClick={toggleDark}
              className="w-9 h-9 rounded-lg border flex items-center justify-center"
              style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-secondary)' }}>
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg"
              style={{ color: 'var(--text-secondary)' }}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 pt-16 md:hidden overflow-y-auto"
          style={{ background: 'var(--bg-white)' }}>
          <div className="px-6 py-6 flex flex-col gap-1">
            {NAV.map(item => (
              item.dropdown ? (
                <div key={item.label}>
                  <p className="px-4 py-2 text-xs font-bold tracking-widest text-orange-500 uppercase mt-2">
                    {item.label}
                  </p>
                  {item.dropdown.map(d => (
                    <Link key={d.href} href={d.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex flex-col px-4 py-3 rounded-xl transition-colors"
                      style={{ color: 'var(--text-primary)' }}>
                      <span className="text-sm font-medium">{d.label}</span>
                      <span className="text-xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{d.desc}</span>
                    </Link>
                  ))}
                </div>
              ) : (
                <Link key={item.href} href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3.5 rounded-xl text-base font-medium transition-colors"
                  style={{ color: isActive(item.href) ? '#F47B20' : 'var(--text-primary)' }}>
                  {item.label}
                </Link>
              )
            ))}
            <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
              <a href={`https://wa.me/${WA_NUMBER}?text=Hi%20Sahith%21%20I%20want%20to%20book%20a%20workshop%20for%20my%20college.%20Please%20share%20availability.`} target="_blank" rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn-primary w-full justify-center text-sm">
                Book Workshop
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
