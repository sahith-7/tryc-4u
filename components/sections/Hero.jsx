'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, Calendar, Users, Star, Award } from 'lucide-react'

const stats = [
  { value: '500+', label: 'Students Trained',  icon: Users },
  { value: '10+',    label: 'Workshops Done',     icon: Calendar },
  { value: '8+',    label: 'Colleges',           icon: Award },
  { value: '4.9',    label: 'Avg Rating',         icon: Star },
]

export default function Hero() {
  const wrapRef = useRef(null)

  useEffect(() => {
    const els = wrapRef.current?.querySelectorAll('.hero-anim')
    els?.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity    = '1'
        el.style.transform  = 'none'
      }, 120 * i)
    })
  }, [])

  return (
    <section
      id="hero"
      ref={wrapRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-16" style={{ background: 'var(--bg-white)' }}
    >
      {/* Background gradient only — no grid */}

      {/* Orange accent shape top-right */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-70 pointer-events-none" style={{ background:"var(--orange-bg)" }} />
      <div className="absolute bottom-0 -left-16 w-72 h-72 rounded-full blur-3xl opacity-60 pointer-events-none" style={{ background:"var(--surface)" }} />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <div>
            {/* Status badge */}
            <div
              className="hero-anim inline-flex items-center gap-2.5 px-4 py-2
                         bg-orange-50 border border-orange-100 rounded-full mb-8"
              style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease' }}
            >
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-orange-600 text-xs font-semibold tracking-wide font-mono">
                Available for Workshops · Uttarakhand, India
              </span>
            </div>

            {/* Headline */}
            <h1
              className="hero-anim font-heading font-bold text-grey-950 mb-4"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                lineHeight: 1.08,
                letterSpacing: '-0.035em',
                opacity: 0,
                transform: 'translateY(16px)',
                transition: 'all 0.5s ease',
              }}
            >
              Train Students.
              <br />
              <span className="text-orange-500">Ship Real AI.</span>
              <br />
              Build Careers.
            </h1>

            {/* Sub-headline */}
            <p
              className="hero-anim text-grey-500 text-lg leading-relaxed mb-8 max-w-md"
              style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease' }}
            >
              Hands-on AI & Full-Stack workshops that take college students from
              zero to a deployed project — with certificates, GitHub portfolios,
              and skills that actually get them hired.
            </p>

            {/* Role pills */}
            <div
              className="hero-anim flex flex-wrap gap-2 mb-10"
              style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease' }}
            >
              {['AI Trainer', 'Full Stack Developer', 'Project Mentor'].map(r => (
                <span key={r} className="tag-orange">{r}</span>
              ))}
            </div>

            {/* CTAs */}
            <div
              className="hero-anim flex flex-wrap gap-3"
              style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease' }}
            >
              <a href="#booking" className="btn-primary">
                Book a Workshop <ArrowRight size={15} />
              </a>
              <a href="#projects" className="btn-secondary">
                View Projects
              </a>
              <a href="#workshops" className="btn-ghost">
                See Past Workshops
              </a>
            </div>
          </div>

          {/* Right — stats + avatar */}
          <div
            className="hero-anim flex flex-col items-center gap-8"
            style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease' }}
          >
            {/* Avatar card */}
            <div className="relative">
              <div
                className="w-52 h-52 rounded-3xl bg-grey-100 border border-grey-200
                           flex items-center justify-center shadow-card-hover overflow-hidden"
              >
                {/* Profile photo — file is at frontend/public/photo.jpg */}
                <img
                  src="/photo.jpg"
                  alt="Sahith Kali — AI Trainer & Full Stack Developer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Orange accent dot */}
              <span className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-orange-500
                               flex items-center justify-center shadow-orange text-white text-lg">
                ⚡
              </span>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
              {stats.map(({ value, label, icon: Icon }) => (
                <div
                  key={label}
                  className="card p-4 flex flex-col gap-2"
                >
                  <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                    <Icon size={16} className="text-orange-500" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-xl leading-none mb-0.5" style={{ color:"var(--text-primary)" }}>
                      {value}
                    </div>
                    <div className="text-xs" style={{ color:"var(--text-tertiary)" }}>{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom ticker — college logos/names */}
        <div className="mt-20 pt-8 border-t border-grey-150">
          <p className="text-center text-xs text-grey-400 mb-5 tracking-widest uppercase font-mono">
            Workshops conducted at
          </p>
          <div className="ticker-wrap">
            <div className="ticker-inner">
              {[
                "Uttaranchal University",
                "Tula's Institute Dehradun",
                "ICAISF-2025 Conference",
                "Uttarakhand State Hackathon",
                "Google Cloud Certified",
                "Plant Digital Twins — Published",
                "HEXAMINDS Team Lead",
                "OpenUp — Live App",
                "Uttaranchal University",
                "Tula's Institute Dehradun",
                "ICAISF-2025 Conference",
                "Uttarakhand State Hackathon",
                "Google Cloud Certified",
                "Plant Digital Twins — Published",
                "HEXAMINDS Team Lead",
                "OpenUp — Live App",
              ].map((name, i) => (
                <span
                  key={i}
                  className="mx-8 text-sm font-medium text-grey-400 whitespace-nowrap
                             hover:text-orange-500 transition-colors cursor-default"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
