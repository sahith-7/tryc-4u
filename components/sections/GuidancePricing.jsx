'use client'

import WAServiceQR from '@/components/ui/WAServiceQR'
import { useEffect, useRef } from 'react'
import { Check } from 'lucide-react'

const BUNDLES = [
  {
    name: 'Quick Start', price: '999', period: 'one-time',
    desc: 'Best for students who need quick help with one thing.',
    includes: ['1 × Resume Review & Rewrite','1 × GitHub Portfolio Setup','Email support for 7 days'],
    featured: false,
  },
  {
    name: 'Placement Ready', price: '2,499', period: 'one-time',
    desc: 'Complete package to crack campus placements.',
    includes: ['Resume + LinkedIn optimisation','1 × Mock Technical Interview','1 × Career Roadmap Session','GitHub Portfolio Setup','AI Tools Introduction Session','WhatsApp support for 30 days'],
    featured: true,
  },
  {
    name: 'Hackathon Pro', price: '1,499', period: 'per hackathon',
    desc: 'End-to-end support for winning hackathons.',
    includes: ['Team strategy & roles','Problem framing session','Tech stack decision','Daily check-in during event','Pitch deck review','Demo coaching'],
    featured: false,
  },
]

export default function GuidancePricing() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.08 })
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="guidance-pricing" ref={ref} className="py-24 section-bg">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="animate-in mb-14 text-center">
          <span className="section-label">Bundles</span>
          <h2 className="section-title">Student Guidance Packages</h2>
          <div className="divider mx-auto" />
          <p className="section-sub mx-auto text-center">Save more with bundles. All sessions on WhatsApp or Google Meet.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5 items-start">
          {BUNDLES.map((b, i) => (
            <div key={b.name} className={`animate-in rounded-2xl border flex flex-col overflow-hidden transition-all duration-300 hover:shadow-card-hover
              ${b.featured ? 'ring-1 ring-orange-300 shadow-orange scale-[1.02]' : 'shadow-card'}`}
              style={{ background:'var(--bg-white)', borderColor:b.featured?'#F47B20':'var(--border)', transitionDelay:`${i*80}ms` }}>
              {b.featured && <div className="bg-orange-500 text-white text-xs font-semibold text-center py-2 tracking-wider uppercase font-mono">Best Value</div>}
              <div className="p-6 flex flex-col flex-1 gap-5">
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1" style={{ color:'var(--text-primary)' }}>{b.name}</h3>
                  <p className="text-sm" style={{ color:'var(--text-tertiary)' }}>{b.desc}</p>
                </div>
                <div>
                  <span className="text-sm" style={{ color:'var(--text-secondary)' }}>₹</span>
                  <span className="font-heading font-bold text-4xl" style={{ color:'var(--text-primary)' }}>{b.price}</span>
                  <span className="text-sm ml-1" style={{ color:'var(--text-tertiary)' }}>{b.period}</span>
                </div>
                <ul className="flex flex-col gap-2.5 flex-1">
                  {b.includes.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color:'var(--text-secondary)' }}>
                      <Check size={13} className="text-orange-500 mt-0.5 flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <a href="https://wa.me/918919439355?text=Hi%20Sahith%21%20I%20want%20to%20book%20a%20student%20guidance%20session.%20Please%20share%20the%20details." target="_blank" rel="noreferrer"
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all duration-200
                    ${b.featured?'bg-orange-500 text-white hover:bg-orange-600 shadow-orange':''}`}
                  style={!b.featured?{background:'var(--surface)',color:'var(--text-primary)',border:'1px solid var(--border)'}:{}}>
                  Book on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      <div className="animate-in mt-8 flex justify-center">
          <div className="max-w-xs w-full">
            <WAServiceQR service="Student Guidance Session" />
          </div>
        </div>
      </div>
    </section>
  )
}
