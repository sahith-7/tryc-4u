'use client'
/**
 * ABOUT SECTION
 * Update the text below to reflect your real experience.
 * Update highlights[] for your real numbers.
 */
import { useEffect, useRef } from 'react'
import { BookOpen, Code2, Rocket, Trophy } from 'lucide-react'

const highlights = [
  { icon: BookOpen, title: 'Published Author',    sub: 'Book chapter in international publication' },
  { icon: Code2,    title: '4 Live Projects',      sub: 'Deployed and accessible online' },
  { icon: Rocket,   title: '8.9 CGPA',             sub: 'B.Tech CSE (AI & ML), Uttaranchal University' },
  { icon: Trophy,   title: 'State Hackathon',       sub: 'Team Lead — HEXAMINDS, Tula\'s Institute 2025' },
]

export default function About() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} className="py-24 section-bg-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left — text */}
          <div className="animate-in">
            <span className="section-label">About Me</span>
            <h2 className="section-title">
              AI Researcher, Developer<br />
              <span className="text-orange-500">& Student Mentor</span>
            </h2>
            <div className="divider" />

            <p className="text-base leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
              I'm <strong style={{ color: 'var(--text-primary)' }}>Sahith Kali</strong>, a B.Tech CSE (AI & ML) student at
              Uttaranchal University, Dehradun — maintaining a <strong style={{ color: 'var(--text-primary)' }}>8.9 CGPA</strong>.
              I build real AI-powered applications and teach others to do the same through hands-on workshops
              and mentorship sessions.
            </p>

            <p className="text-base leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
              I authored a chapter in{' '}
              <strong style={{ color: 'var(--text-primary)' }}>
                "Plant Digital Twins: The Fusion of Biology and Artificial Intelligence"
              </strong>
              {' '}— an internationally published book (DOI: 10.55938/wlp.v2i7.310).
              I presented research at the{' '}
              <strong style={{ color: 'var(--text-primary)' }}>2nd International Conference on AI for a Sustainable Future (ICAISF-2025)</strong>
              {' '}at Uttaranchal University.
            </p>

            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
              As Team Lead of <strong style={{ color: 'var(--text-primary)' }}>HEXAMINDS</strong> at the
              Uttarakhand State Level Hackathon 2025, I led development of an offline educational
              gaming platform. I believe the best way to learn is by building and shipping real products.
            </p>

            {/* Resume download */}
            <a href="/resume.pdf" download="Sahith_Kali_Resume.pdf"
              className="btn-primary inline-flex gap-2">
              ↓ Download Resume
            </a>

            {/* Skills pills */}
            <div className="flex flex-wrap gap-2 mt-6">
              {['Python','Java','JavaScript','Node.js','React','HTML/CSS','Git','VS Code',
                'AI/ML','Android Studio','Firebase','Full Stack'].map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>

          {/* Right — highlights */}
          <div className="grid grid-cols-2 gap-3">
            {highlights.map(({ icon: Icon, title, sub }, i) => (
              <div key={title} className={`animate-in delay-${(i+1)*100} card p-5`}>
                <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100
                                flex items-center justify-center mb-4">
                  <Icon size={18} className="text-orange-500" />
                </div>
                <div className="font-heading font-bold text-lg mb-1"
                  style={{ color: 'var(--text-primary)' }}>{title}</div>
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{sub}</div>
              </div>
            ))}

            {/* Quote card */}
            <div className="col-span-2 animate-in delay-300 rounded-xl2 p-5 bg-orange-500 text-white">
              <div className="text-2xl mb-3 opacity-60">"</div>
              <p className="text-sm leading-relaxed font-medium opacity-90">
                The best workshop I can give is one where students leave with something
                deployed — not just a certificate, but real confidence.
              </p>
              <div className="mt-4 pt-4 border-t border-white/20 text-xs opacity-70 font-mono">
                — Sahith Kali, TRY-C
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
