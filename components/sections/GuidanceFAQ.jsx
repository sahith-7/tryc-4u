'use client'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  { q:'How are sessions conducted?', a:'All sessions are on WhatsApp voice/video call or Google Meet. You book a slot and I send the link. No travelling needed.' },
  { q:'I am a first-year student. Is this for me?', a:'Absolutely. The earlier you start, the better. Career roadmapping and AI guidance are especially valuable in first/second year — before everyone else starts preparing.' },
  { q:'How long is a session?', a:'Most sessions are 45–60 minutes. Hackathon support is ongoing (daily check-ins during the event). Resume review is done async within 24 hours.' },
  { q:'What if I am not satisfied?', a:'If you feel the session was not useful, I offer one free follow-up session. I want you to walk away with real value — not just a certificate.' },
  { q:'Do you give references or LORs?', a:'Yes, after 2+ sessions. I provide a LinkedIn recommendation and a reference letter for internships and higher studies based on your work.' },
  { q:'Can a group of friends book together?', a:'Yes. Group sessions (up to 4 students) are available at a discounted rate. WhatsApp me for group pricing.' },
]

export default function GuidanceFAQ() {
  const ref = useRef(null)
  const [open, setOpen] = useState(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.08 })
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-24 section-bg-alt">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <div className="animate-in mb-12 text-center">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Common Questions</h2>
          <div className="divider mx-auto" />
        </div>
        <div className="animate-in flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="card overflow-hidden" style={{ borderColor: open===i ? '#F47B20' : 'var(--border)' }}>
              <button onClick={() => setOpen(open===i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left gap-4 transition-colors"
                style={{ background: open===i ? '#FEF3EA' : 'transparent' }}>
                <span className="text-sm font-semibold" style={{ color:'var(--text-primary)' }}>{faq.q}</span>
                <ChevronDown size={16} className={`flex-shrink-0 text-orange-500 transition-transform duration-300 ${open===i?'rotate-180':''}`} />
              </button>
              {open===i && (
                <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color:'var(--text-secondary)' }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
