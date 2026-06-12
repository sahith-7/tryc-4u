'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Globe, Zap, Star } from 'lucide-react'

const NICHES = ['Gyms & Fitness','Restaurants','Coaching Centres','Consultancies','Clinics','Real Estate','Salons & Spas','NGOs & Trusts']

export default function FreelanceHero() {
  const ref = useRef(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.hero-anim')
    els?.forEach((el, i) => setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'none' }, 100 * i))
  }, [])

  return (
    <section ref={ref} className="relative min-h-[85vh] flex items-center pt-16 overflow-hidden"
      style={{ background: 'var(--bg-white)' }}>
      {/* Grid bg */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '48px 48px', opacity: 0.5
      }} />
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ background: 'rgba(244,123,32,0.06)' }} />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="hero-anim inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border"
              style={{ background: '#FEF3EA', borderColor: '#FDE0C5', opacity: 0, transform: 'translateY(14px)', transition: 'all 0.5s ease' }}>
              <Globe size={13} className="text-orange-500" />
              <span className="text-orange-600 text-xs font-semibold tracking-wide font-mono">Freelance Web Development</span>
            </div>

            <h1 className="hero-anim mb-4"
              style={{ fontFamily: 'var(--font-sora)', fontSize: 'clamp(2rem,4.5vw,3.5rem)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', color: 'var(--text-primary)', opacity: 0, transform: 'translateY(14px)', transition: 'all 0.5s ease' }}>
              Stunning Websites<br />
              <span className="text-orange-500">for Every Business</span>
            </h1>

            <p className="hero-anim mb-8 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)', opacity: 0, transform: 'translateY(14px)', transition: 'all 0.5s ease' }}>
              Fast, mobile-first, SEO-optimised websites built for gyms, restaurants, coaching centres, clinics, and more — delivered in days, not months.
            </p>

            <div className="hero-anim flex flex-wrap gap-3" style={{ opacity: 0, transform: 'translateY(14px)', transition: 'all 0.5s ease' }}>
              <a href="#freelance-pricing" className="btn-primary">View Packages <ArrowRight size={15} /></a>
              <Link href="/#contact" className="btn-secondary">Get Free Quote</Link>
            </div>

            <div className="hero-anim mt-8 flex flex-wrap gap-3" style={{ opacity: 0, transform: 'translateY(14px)', transition: 'all 0.5s ease' }}>
              {[{ icon: Zap, text: '3–7 Day Delivery' }, { icon: Star, text: 'Mobile First' }, { icon: Globe, text: 'SEO Optimised' }].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium"
                  style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-secondary)' }}>
                  <Icon size={13} className="text-orange-500" /> {text}
                </div>
              ))}
            </div>
          </div>

          {/* Niche cards */}
          <div className="hero-anim grid grid-cols-2 gap-3" style={{ opacity: 0, transform: 'translateY(14px)', transition: 'all 0.5s ease' }}>
            {NICHES.map((name, i) => (
              <div key={name} className="card p-4 text-sm font-medium flex items-center gap-2.5 cursor-default"
                style={{ transitionDelay: `${i * 40}ms` }}>
                <span className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" />
                <span style={{ color: 'var(--text-primary)' }}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
