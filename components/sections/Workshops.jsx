'use client'
/**
 * WORKSHOPS SECTION
 * ──────────────────────────────────────────────────────
 * TO ADD A WORKSHOP: copy one object in WORKSHOPS below.
 * cat options: 'AI' | 'ML' | 'Web Dev' | 'Deployment' | 'Career'
 * ──────────────────────────────────────────────────────
 */
import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Calendar, Users, MapPin } from 'lucide-react'

const WORKSHOPS = [
  {
    college:  'Uttaranchal University, Dehradun',
    topic:    '2nd International Conference on AI for a Sustainable Future (ICAISF-2025)',
    date:     'Nov 2025',
    students: 200,
    cat:      'AI',
    city:     'Dehradun',
    note:     'Research paper presentation — AI in Software Society',
  },
  {
    college:  "Tula's Institute, Dehradun",
    topic:    'AI & Coding Hackathon — Uttarakhand State Level',
    date:     'Nov 2025',
    students: 150,
    cat:      'AI',
    city:     'Dehradun',
    note:     'Team Lead — HEXAMINDS team · Rajat Jayanti Festival 2025',
  },
  {
    college:  'Uttaranchal University, Dehradun',
    topic:    'AI Workshop — Python & Machine Learning Fundamentals',
    date:     '2025',
    students: 60,
    cat:      'ML',
    city:     'Dehradun',
    note:     'Hands-on ML session for B.Tech students',
  },
  {
    college:  'Uttaranchal University, Dehradun',
    topic:    'Full Stack Web Development Bootcamp',
    date:     '2025',
    students: 45,
    cat:      'Web Dev',
    city:     'Dehradun',
    note:     'HTML, CSS, JS, Node.js, deployment on Vercel',
  },
]

const CATS = ['All', 'AI', 'ML', 'Web Dev', 'Deployment', 'Career']

const CAT_COLORS = {
  AI:         'bg-orange-50 text-orange-600 border-orange-100',
  ML:         'bg-blue-50 text-blue-600 border-blue-100',
  'Web Dev':  'bg-green-50 text-green-700 border-green-100',
  Deployment: 'bg-purple-50 text-purple-600 border-purple-100',
  Career:     'bg-grey-100 text-grey-600 border-grey-200',
}

export default function Workshops() {
  const ref = useRef(null)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.06 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const shown = filter === 'All' ? WORKSHOPS : WORKSHOPS.filter(w => w.cat === filter)

  return (
    <section id="workshops" ref={ref} className="py-24" style={{ background: 'var(--bg-white)' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <div className="animate-in mb-10">
          <span className="section-label">Workshop History</span>
          <h2 className="section-title">Where I've Taught & Presented</h2>
          <div className="divider" />
          <p className="section-sub">
            Conferences, hackathons, and college sessions across Uttarakhand.
          </p>
        </div>

        {/* Filters */}
        <div className="animate-in flex gap-2 mb-8 flex-wrap">
          {CATS.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                filter === cat ? 'bg-orange-500 text-white shadow-orange' : ''
              }`}
              style={filter !== cat ? {
                background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-secondary)'
              } : {}}>
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {shown.map((w, i) => (
            <div key={w.college + w.date}
              className="animate-in card p-5 flex gap-4"
              style={{ transitionDelay: `${i * 60}ms` }}>

              {/* Orange accent bar */}
              <div className="w-1 rounded-full bg-orange-400 flex-shrink-0 self-stretch" />

              <div className="flex-1 min-w-0">
                {/* Verified + category */}
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-2xs font-semibold
                                   text-green-600 bg-green-50 border border-green-100
                                   px-2 py-0.5 rounded-full font-mono">
                    <CheckCircle2 size={10} /> VERIFIED
                  </span>
                  <span className={`text-2xs font-semibold px-2 py-0.5 rounded-full border font-mono ${CAT_COLORS[w.cat]}`}>
                    {w.cat}
                  </span>
                </div>

                <h3 className="font-heading font-semibold text-sm mb-1"
                  style={{ color: 'var(--text-primary)' }}>{w.college}</h3>
                <p className="text-sm mb-1 text-orange-500 font-medium">{w.topic}</p>
                {w.note && (
                  <p className="text-xs mb-3" style={{ color: 'var(--text-tertiary)' }}>{w.note}</p>
                )}

                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    <Calendar size={11} /> {w.date}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    <Users size={11} /> {w.students} attendees
                  </span>
                  <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    <MapPin size={11} /> {w.city}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Photo strip */}
        <div className="animate-in mt-10">
          <p className="text-xs font-mono tracking-widest uppercase mb-4"
            style={{ color: 'var(--text-tertiary)' }}>Workshop & Event Photos</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { src: '/workshops/ai-conference.jpg',  alt: 'ICAISF 2025 Research Presentation' },
              { src: '/workshops/tulas-hackathon.jpg', alt: 'State Level AI Hackathon Award' },
              { src: '/certs/icaisf.jpg',             alt: 'ICAISF Certificate' },
            ].map(img => (
              <div key={img.src} className="rounded-xl overflow-hidden aspect-video"
                style={{ background: 'var(--surface)' }}>
                <img src={img.src} alt={img.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
