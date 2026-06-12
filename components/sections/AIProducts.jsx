'use client'

import WAServiceQR from '@/components/ui/WAServiceQR'
import { useEffect, useRef, useState } from 'react'
import { Bot, Search, Image, Mic, BarChart3, FileText, Repeat2, ShieldCheck, ArrowRight, ChevronDown, Check, Zap } from 'lucide-react'

const WA = '918919439355'

const INTEGRATIONS = [
  {
    icon: Bot,
    color: 'bg-purple-50 text-purple-500 border-purple-100',
    title: 'AI Chatbot',
    short: 'Add a smart chatbot to your website or app',
    desc: 'A 24/7 AI assistant that answers customer questions, handles bookings, gives product info — trained on your specific business data. Works on WhatsApp, web, or mobile app.',
    examples: ['Gym chatbot for membership queries','Restaurant chatbot for menu & reservations','Coaching centre FAQ bot'],
    price: 'From ₹4,999',
    time:  '3–5 days',
  },
  {
    icon: Search,
    color: 'bg-blue-50 text-blue-500 border-blue-100',
    title: 'Smart Search',
    short: 'Upgrade basic search to AI-powered semantic search',
    desc: 'Replace keyword search with AI that understands what users mean — not just what they type. Works for product catalogues, course listings, doctor directories.',
    examples: ['E-commerce product search','Course & batch finder','Job portal smart filter'],
    price: 'From ₹6,999',
    time:  '5–7 days',
  },
  {
    icon: FileText,
    color: 'bg-orange-50 text-orange-500 border-orange-100',
    title: 'Auto Content Generation',
    short: 'Generate product descriptions, emails, reports automatically',
    desc: 'AI writes descriptions, marketing copy, student reports, invoices, and summaries for your business automatically — saving hours of manual work.',
    examples: ['Product descriptions for e-commerce','Auto student progress reports','Automated email campaigns'],
    price: 'From ₹5,999',
    time:  '4–6 days',
  },
  {
    icon: Image,
    color: 'bg-teal-50 text-teal-600 border-teal-100',
    title: 'Image Recognition',
    short: 'Let your app see and understand photos',
    desc: 'Add computer vision to your app — identify products, detect defects, categorise photos automatically, or verify identities from images.',
    examples: ['Crop disease detection (AgriTech)','Gym form analysis from video','Product damage verification'],
    price: 'From ₹9,999',
    time:  '7–10 days',
  },
  {
    icon: BarChart3,
    color: 'bg-green-50 text-green-600 border-green-100',
    title: 'Predictive Analytics',
    short: 'Predict trends, demand, and customer behaviour',
    desc: 'Use historical data to predict future sales, student dropout risk, inventory needs, or peak times — so you can make smarter decisions proactively.',
    examples: ['Sales forecasting for businesses','Student performance prediction','Inventory demand planning'],
    price: 'From ₹12,999',
    time:  '7–14 days',
  },
  {
    icon: Repeat2,
    color: 'bg-indigo-50 text-indigo-500 border-indigo-100',
    title: 'AI Recommendation Engine',
    short: 'Show users what they want before they search for it',
    desc: '"People who bought X also liked Y" — a personalised recommendation system that increases engagement and sales on your platform.',
    examples: ['Course recommendations for students','Product suggestions for stores','Content personalisation for apps'],
    price: 'From ₹11,999',
    time:  '7–10 days',
  },
  {
    icon: Mic,
    color: 'bg-rose-50 text-rose-500 border-rose-100',
    title: 'Voice Commands',
    short: 'Add hands-free voice control to any app',
    desc: 'Let users speak to your app — voice search, voice booking, voice notes. Especially useful for healthcare, fitness, and accessibility-focused apps.',
    examples: ['Voice booking for restaurants','Hands-free gym timer','Voice-to-text note taking'],
    price: 'From ₹8,999',
    time:  '5–8 days',
  },
  {
    icon: ShieldCheck,
    color: 'bg-amber-50 text-amber-600 border-amber-100',
    title: 'Fraud & Anomaly Detection',
    short: 'Detect fake bookings, spam, and suspicious activity',
    desc: 'AI monitoring that flags unusual patterns — fake reviews, duplicate bookings, suspicious login attempts, or payment fraud — before they cause damage.',
    examples: ['Fake review detection','Payment fraud alerts','Duplicate registration filter'],
    price: 'From ₹7,999',
    time:  '5–7 days',
  },
]

const PROCESS = [
  { n:'01', t:'Discovery Call',        d:'30-min WhatsApp call — I understand your existing app/website and what you want AI to do.' },
  { n:'02', t:'Feasibility & Quote',   d:'I check your tech stack compatibility and send a detailed quote within 24 hours.' },
  { n:'03', t:'50% Advance',          d:'Project starts. I work on your existing codebase without breaking existing features.' },
  { n:'04', t:'AI Integration',        d:'I build and test the AI feature. You get a preview link before anything goes live.' },
  { n:'05', t:'Review & Deploy',       d:'You approve → I deploy to your live app → full handover with documentation.' },
]

export default function AIProducts() {
  const ref = useRef(null)
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.06 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const enquireMsg = (title) => encodeURIComponent(
    `Hi Sahith! I'm interested in the "${title}" AI integration for my app/website.\n\nMy current tech stack: \nWhat I need: \nMy website/app: `
  )

  return (
    <section id="ai-products" ref={ref} className="py-24 section-bg">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="animate-in mb-14">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <span className="section-label">AI Integration Services</span>
              <h2 className="section-title">Add AI to Your Existing App</h2>
              <div className="divider" />
              <p className="section-sub">
                Already have a website or app? I can plug in powerful AI features —
                without rebuilding from scratch. From chatbots to predictive analytics,
                I integrate AI into your existing tech stack cleanly and fast.
              </p>
            </div>
            <div className="flex flex-col gap-2 items-end flex-shrink-0">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <Zap size={14} className="text-orange-500" />
                <span style={{ color: 'var(--text-secondary)' }}>Works with any stack</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <Check size={14} className="text-green-500" />
                <span style={{ color: 'var(--text-secondary)' }}>Won't break existing features</span>
              </div>
            </div>
          </div>
        </div>

        {/* Integration cards — accordion on mobile, grid on desktop */}
        <div className="grid md:grid-cols-2 gap-4 mb-16">
          {INTEGRATIONS.map(({ icon: Icon, color, title, short, desc, examples, price, time }, i) => (
            <div key={title} className="animate-in card overflow-hidden"
              style={{ transitionDelay: `${i * 50}ms` }}>
              {/* Card header — always visible */}
              <button
                className="w-full flex items-start gap-4 p-5 text-left transition-colors"
                style={{ background: expanded === i ? 'var(--surface)' : 'transparent' }}
                onClick={() => setExpanded(expanded === i ? null : i)}>
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 mt-0.5 ${color}`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading font-semibold text-base" style={{ color: 'var(--text-primary)' }}>
                      {title}
                    </h3>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs font-bold text-orange-500">{price}</span>
                      <ChevronDown size={14} style={{ color: 'var(--text-tertiary)' }}
                        className={`transition-transform duration-300 ${expanded === i ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                  <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{short}</p>
                </div>
              </button>

              {/* Expanded details */}
              {expanded === i && (
                <div className="px-5 pb-5" style={{ borderTop: '1px solid var(--border)' }}>
                  <p className="text-sm leading-relaxed mt-4 mb-4" style={{ color: 'var(--text-secondary)' }}>
                    {desc}
                  </p>

                  <div className="mb-4">
                    <div className="text-xs font-mono font-bold tracking-wider uppercase mb-2"
                      style={{ color: 'var(--text-tertiary)' }}>
                      Example Use Cases
                    </div>
                    <ul className="flex flex-col gap-1.5">
                      {examples.map(ex => (
                        <li key={ex} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                          <ArrowRight size={12} className="text-orange-400 mt-0.5 flex-shrink-0" />{ex}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex gap-4 text-xs" style={{ color: 'var(--text-tertiary)' }}>
                      <span>⏱ {time}</span>
                      <span>💰 {price}</span>
                    </div>
                    <a href={`https://wa.me/${WA}?text=${enquireMsg(title)}`}
                      target="_blank" rel="noreferrer"
                      className="btn-primary text-xs px-4 py-2">
                      Enquire on WhatsApp <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Process */}
        <div className="animate-in delay-200">
          <h3 className="font-heading font-bold text-xl mb-2" style={{ color: 'var(--text-primary)' }}>
            How AI Integration Works
          </h3>
          <p className="text-sm mb-8" style={{ color: 'var(--text-secondary)' }}>
            I work on your existing codebase — no rebuilding from scratch.
          </p>
          <div className="grid md:grid-cols-5 gap-3">
            {PROCESS.map((s, i) => (
              <div key={s.n} className="card p-4 flex flex-col gap-3 relative animate-in"
                style={{ transitionDelay: `${i * 60}ms` }}>
                {/* Connector line */}
                {i < PROCESS.length - 1 && (
                  <div className="hidden md:block absolute -right-1.5 top-1/2 -translate-y-1/2 z-10">
                    <div className="w-3 h-0.5 bg-orange-300" />
                  </div>
                )}
                <span className="w-8 h-8 rounded-lg bg-orange-500 text-white font-mono font-bold text-xs flex items-center justify-center">
                  {s.n}
                </span>
                <div>
                  <div className="font-heading font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>{s.t}</div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp QR */}
        <div className="animate-in mt-4 mb-6 flex justify-center">
          <div className="max-w-xs w-full">
            <WAServiceQR service="AI Integration for my App" />
          </div>
        </div>

        {/* CTA bar */}
        <div className="animate-in mt-10 p-6 rounded-2xl bg-orange-500 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-heading font-bold text-xl mb-1">Have an existing app that needs AI?</div>
            <div className="text-sm opacity-80">Tell me what you have and what you want — I'll tell you what's possible and the cost.</div>
          </div>
          <a href={`https://wa.me/${WA}?text=${encodeURIComponent("Hi Sahith! I want to add AI features to my existing app/website.\n\nMy stack: \nWhat I need: ")}`}
            target="_blank" rel="noreferrer"
            className="bg-white text-orange-500 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors flex-shrink-0 whitespace-nowrap">
            Chat on WhatsApp →
          </a>
        </div>

      </div>
    </section>
  )
}
