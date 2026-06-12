'use client'

import WAServiceQR from '@/components/ui/WAServiceQR'
import { useEffect, useRef } from 'react'

const STEPS = [
  { n:'01', title:'Free Discovery Call',    desc:'30-min call to understand your business, goals, and what pages you need. I send a written quote the same day.',      time:'Day 0' },
  { n:'02', title:'50% Advance Payment',    desc:'Project starts after advance payment. I send a project agreement over WhatsApp with scope, timeline, and price.',   time:'Day 1' },
  { n:'03', title:'Design Mockup',          desc:'I share a homepage design mockup for your feedback before coding. You approve the look, then I build everything.', time:'Day 1–2' },
  { n:'04', title:'Development',            desc:'I build the full website — responsive, fast, and exactly as discussed. You can track progress via shared preview link.', time:'Day 2–6' },
  { n:'05', title:'Review & Revisions',     desc:'You review the live preview link. Request changes within the agreed revision rounds. Most clients need 1–2 rounds.', time:'Day 6–7' },
  { n:'06', title:'Launch & Handover',      desc:'Final payment → I deploy to your domain, hand over all logins, and record a 10-min walkthrough video for you.',     time:'Day 7' },
]

export default function FreelanceProcess() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.06 })
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="freelance-process" ref={ref} className="py-24 section-bg-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="animate-in mb-14 text-center">
          <span className="section-label">Process</span>
          <h2 className="section-title">How We Work Together</h2>
          <div className="divider mx-auto" />
          <p className="section-sub mx-auto text-center">Transparent, fast, and zero surprises — from first call to launch.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {STEPS.map((s, i) => (
            <div key={s.n} className="animate-in card p-6 flex flex-col gap-4" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="flex items-start justify-between">
                <span className="w-10 h-10 rounded-xl bg-orange-500 text-white font-mono font-bold text-sm flex items-center justify-center flex-shrink-0">{s.n}</span>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full border" style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-tertiary)' }}>{s.time}</span>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-base mb-2" style={{ color: 'var(--text-primary)' }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="animate-in mt-10 p-6 rounded-2xl bg-orange-500 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-heading font-bold text-xl mb-1">Ready to get your business online?</div>
            <div className="text-sm opacity-80">Free discovery call — no commitment needed.</div>
          </div>
          <a href="https://wa.me/918919439355?text=Hi%20Sahith%21%20I%20need%20a%20website%20for%20my%20business.%20Can%20we%20discuss%20the%20requirements%3F" target="_blank" rel="noreferrer"
            className="bg-white text-orange-500 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors flex-shrink-0 whitespace-nowrap">
            WhatsApp Me →
          </a>
        </div>
      </div>
    </section>
  )
}
