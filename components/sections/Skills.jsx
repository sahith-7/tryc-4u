'use client'
/**
 * SKILLS SECTION
 * Update the skill groups below with your real skills.
 * pct = proficiency percentage (0–100)
 */
import { useEffect, useRef, useState } from 'react'

const SKILL_GROUPS = [
  {
    category: 'AI & Machine Learning',
    skills: [
      { name: 'Python for AI/ML',         pct: 90 },
      { name: 'Machine Learning',          pct: 82 },
      { name: 'Neural Networks',           pct: 75 },
      { name: 'Prompt Engineering',        pct: 92 },
    ],
  },
  {
    category: 'Web & App Development',
    skills: [
      { name: 'HTML, CSS, JavaScript',  pct: 88 },
      { name: 'React.js / Node.js',     pct: 78 },
      { name: 'MongoDB',                pct: 72 },
      { name: 'Android (Java/Kotlin)',   pct: 70 },
    ],
  },
  {
    category: 'Tools & Platforms',
    skills: [
      { name: 'Git & GitHub',     pct: 85 },
      { name: 'VS Code',          pct: 95 },
      { name: 'Firebase',         pct: 72 },
      { name: 'Vercel / Render',  pct: 80 },
    ],
  },
]

const TOOLS = [
  'Python','Java','JavaScript','HTML','CSS','Node.js','React',
  'MongoDB','Android Studio','Firebase','Git','VS Code',
  'Vercel','Render','ChatGPT API','Gemini','Google Cloud',
]

export default function Skills() {
  const ref = useRef(null)
  const [fired, setFired] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          if (!fired) {
            setFired(true)
            setTimeout(() => {
              ref.current?.querySelectorAll('.skill-fill').forEach(bar => {
                bar.style.width = bar.dataset.pct + '%'
              })
            }, 200)
          }
        }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [fired])

  return (
    <section id="skills" ref={ref} className="py-24" style={{ background: 'var(--bg-white)' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <div className="animate-in mb-14">
          <span className="section-label">Skills</span>
          <h2 className="section-title">What I Work With</h2>
          <div className="divider" />
          <p className="section-sub">
            A practical stack built around AI development, full-stack engineering, and mobile apps.
          </p>
        </div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {SKILL_GROUPS.map((group, gi) => (
            <div key={group.category}
              className={`animate-in delay-${(gi + 1) * 100} card p-6`}>
              <h3 className="font-heading font-semibold text-sm pb-4 mb-5"
                style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border)' }}>
                {group.category}
              </h3>
              <div className="flex flex-col gap-5">
                {group.skills.map(s => (
                  <div key={s.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{s.name}</span>
                      <span className="text-xs font-mono text-orange-500">{s.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--surface)' }}>
                      <div className="skill-fill h-full rounded-full" data-pct={s.pct} style={{ width: 0 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools */}
        <div className="animate-in delay-300">
          <h3 className="text-xs font-mono tracking-widest uppercase mb-4"
            style={{ color: 'var(--text-tertiary)' }}>
            Tools &amp; Platforms
          </h3>
          <div className="flex flex-wrap gap-2">
            {TOOLS.map(t => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>

      </div>
    </section>
  )
}
