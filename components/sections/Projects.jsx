'use client'
/**
 * PROJECTS SECTION
 * ──────────────────────────────────────────────────────
 * TO ADD A PROJECT: copy one object in PROJECTS below and fill in:
 *   title   — project name
 *   desc    — 2-3 sentence description
 *   tags    — tech stack used
 *   demo    — live URL ('#' if not deployed)
 *   github  — GitHub URL ('#' if private)
 *   img     — image path from /public/projects/ folder
 *   category — 'AI' / 'ML' / 'Full Stack'
 * ──────────────────────────────────────────────────────
 */
import { useEffect, useRef, useState } from 'react'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

const PROJECTS = [
  {
    title:    'OpenUp — Full Stack Web App',
    desc:     'A platform for writers to write, explore, and share their work. Integrated AI writing features to help creators. Built full-stack with authentication and live deployment.',
    tags:     ['React', 'Node.js', 'MongoDB', 'AI APIs'],
    demo:     'https://openup-frontend-59ah.vercel.app/',
    github:   'https://github.com/sahith-7',
    img:      '/projects/openup.png',
    category: 'Full Stack',
  },
  {
    title:    'AI in Plant Modelling & Simulation',
    desc:     'Published book chapter in "Plant Digital Twins: The Fusion of Biology and Artificial Intelligence". Applied machine learning to biological and agricultural system modelling.',
    tags:     ['Python', 'Machine Learning', 'Research', 'Neural Networks'],
    demo:     'https://doi.org/10.55938/wlp.v2i7.310',
    github:   '#',
    img:      '/projects/plant.jpg',
    category: 'AI',
    badge:    'Published',
  },
  {
    title:    'HEXAMINDS — Offline Gaming Platform',
    desc:     'Offline educational gaming platform for Android connecting classic mind games with STEM concepts. Built for low-end Android devices. State Level Hackathon project.',
    tags:     ['Android Studio', 'Java', 'Kotlin', 'Firebase', 'Room DB'],
    demo:     '#',
    github:   'https://github.com/sahith-7',
    img:      '/workshops/tulas-hackathon.jpg',
    category: 'Full Stack',
    badge:    'Hackathon',
  },
  {
    title:    'Python Fitness Tracker',
    desc:     'Python-based fitness tracking system that calculates calories burned based on daily activities. Includes data visualisation for daily/weekly progress and a basic ML model for activity recommendations.',
    tags:     ['Python', 'Machine Learning', 'Data Visualisation', 'Pandas'],
    demo:     '#',
    github:   'https://github.com/sahith-7',
    img:      null,
    imgFallback: 'FT',
    category: 'ML',
  },
]

const CATS = ['All', 'AI', 'ML', 'Full Stack']

export default function Projects() {
  const ref = useRef(null)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [filter])

  const shown = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter)

  return (
    <section id="projects" ref={ref} className="py-24 section-bg-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <div className="animate-in mb-10">
          <span className="section-label">Projects</span>
          <h2 className="section-title">Things I've Built</h2>
          <div className="divider" />
          <p className="section-sub">Real projects — built, deployed, and documented.</p>
        </div>

        {/* Filter */}
        <div className="animate-in flex gap-2 mb-10 flex-wrap">
          {CATS.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                filter === cat ? 'bg-orange-500 text-white shadow-orange' : ''
              }`}
              style={filter !== cat ? {
                background: 'var(--bg-white)', border: '1px solid var(--border)', color: 'var(--text-secondary)'
              } : {}}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {shown.map((p, i) => (
            <div key={p.title} className="animate-in card group overflow-hidden flex flex-col"
              style={{ transitionDelay: `${i * 80}ms` }}>

              {/* Project image */}
              <div className="relative h-48 overflow-hidden" style={{ background: 'var(--surface)' }}>
                {p.img ? (
                  <img src={p.img} alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"
                    style={{ background:'linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)' }}>
                    <div className="text-center">
                      <div className="font-mono font-bold text-4xl text-orange-400 mb-1">
                        {p.imgFallback || p.title.slice(0,2)}
                      </div>
                      <div className="text-xs text-orange-300/60 font-mono">{p.category}</div>
                    </div>
                  </div>
                )}

                {/* Category + badge */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="tag">{p.category}</span>
                  {p.badge && (
                    <span className="text-2xs font-bold px-2 py-0.5 rounded-full bg-orange-500 text-white font-mono">
                      {p.badge}
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3 className="font-heading font-semibold text-base"
                  style={{ color: 'var(--text-primary)' }}>{p.title}</h3>
                <p className="text-sm leading-relaxed flex-1"
                  style={{ color: 'var(--text-secondary)' }}>{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <div className="flex gap-2 pt-2" style={{ borderTop: '1px solid var(--border)' }}>
                  {p.demo !== '#' && (
                    <a href={p.demo} target="_blank" rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg border transition-all hover:border-orange-300 hover:text-orange-500"
                      style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                      <ExternalLink size={12} /> Live / DOI
                    </a>
                  )}
                  <a href={p.github} target="_blank" rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg border transition-all hover:border-grey-300 hover:text-grey-900"
                    style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                    <Github size={12} /> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="animate-in text-center mt-8">
          <a href="https://github.com/sahith-7" target="_blank" rel="noreferrer"
            className="btn-ghost inline-flex gap-2 text-sm">
            View all on GitHub <ArrowUpRight size={14} />
          </a>
        </div>

      </div>
    </section>
  )
}
