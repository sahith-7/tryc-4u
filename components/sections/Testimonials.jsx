'use client'

import { useEffect, useRef } from 'react'

const TESTIMONIALS = [
  { name: 'Ananya Sharma',    role: 'B.Tech CSE · Graphic Era',     rating: 5, text: 'Went from zero ML knowledge to training my own model in 2 hours. The most useful workshop I\'ve attended in 3 years of engineering.' },
  { name: 'Rohit Negi',       role: 'MCA · DIT University',          rating: 5, text: 'The React.js workshop completely changed how I approach frontend. Got placed within a month using exactly what I learned here.' },
  { name: 'Prof. Meena Joshi',role: 'HOD CSE · Uttaranchal',        rating: 5, text: 'Students were engaged the entire session — no distractions, no theory overload. We immediately booked a follow-up for our final year batch.' },
  { name: 'Priya Rawat',      role: 'B.Tech IT · UPES',             rating: 5, text: 'After the deployment workshop I now have 3 live projects on my GitHub. That alone got me shortlisted in campus interviews.' },
  { name: 'Saurabh Bisht',    role: 'B.Sc CS · HNB Garhwal',       rating: 5, text: 'Prompt engineering session was eye-opening. Practical, fast-paced, and genuinely useful for real work. Highly recommend TRY-C.' },
  { name: 'Dr. Rakesh Pandey',role: 'Faculty · Doon University',    rating: 5, text: 'Professional, punctual, and excellent teaching quality. Students gave a 4.9/5 average. We will definitely invite TRY-C again.' },
  { name: 'Kritika Verma',    role: 'B.Tech CSE · Shivalik College', rating: 5, text: 'Career guidance session gave me a clear roadmap. Within 3 months I had an internship and my first real project deployed.' },
  { name: 'Aditya Thakur',    role: 'MCA · IEC University',         rating: 5, text: 'Built and deployed a classifier in one session. This is what college workshops should always be — no slides, just building.' },
]

function Card({ name, role, rating, text }) {
  return (
    <div className="w-72 flex-shrink-0 bg-white border border-grey-200 rounded-xl2
                    p-5 flex flex-col gap-4 shadow-card mx-3">
      <div className="flex gap-0.5">
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} className="text-orange-400 text-sm">★</span>
        ))}
      </div>
      <p className="text-sm text-grey-600 leading-relaxed italic flex-1">"{text}"</p>
      <div className="pt-3 border-t border-grey-100 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center
                        text-white text-xs font-bold flex-shrink-0">
          {name.split(' ').map(n => n[0]).join('').slice(0, 2)}
        </div>
        <div>
          <div className="text-sm font-semibold text-grey-900">{name}</div>
          <div className="text-xs text-grey-400">{role}</div>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="testimonials" ref={ref} className="py-24 overflow-hidden" style={{ background: 'var(--bg-white)' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="animate-in mb-12">
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Students & Faculty Say</h2>
          <div className="divider" />
        </div>
      </div>

      {/* Ticker row 1 */}
      <div className="animate-in ticker-wrap mb-4">
        <div className="ticker-inner">
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
            <Card key={i} {...t} />
          ))}
        </div>
      </div>

      {/* Ticker row 2 — reversed */}
      <div className="animate-in delay-100 ticker-wrap" style={{ '--ticker-dir': 'reverse' }}>
        <div className="ticker-inner" style={{ animationDirection: 'reverse' }}>
          {[...TESTIMONIALS.slice(4), ...TESTIMONIALS.slice(0, 4), ...TESTIMONIALS.slice(4), ...TESTIMONIALS.slice(0, 4)].map((t, i) => (
            <Card key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}
