'use client'

import WAServiceQR from '@/components/ui/WAServiceQR'
import { useEffect, useRef } from 'react'
import { Check, ArrowRight } from 'lucide-react'

const PLANS = [
  {
    name:     'Intro to AI',
    price:    '999',
    duration: '1 Hour',
    capacity: 'Up to 60 students',
    desc:     'First exposure to AI concepts — ideal for any stream.',
    features: [
      'What is AI & why it matters',
      'Live AI tool demonstrations',
      'Hands-on prompt engineering',
      'Interactive Q&A session',
      'Participation certificate',
    ],
    featured: false,
    cta:      'Book Intro Session',
  },
  {
    name:     'AI + ML Bootcamp',
    price:    '1,999',
    duration: '2–3 Hours',
    capacity: 'Up to 80 students',
    desc:     'Hands-on session — students build and test a real ML model.',
    features: [
      'ML concepts with live demos',
      'Python for AI crash course',
      'Build your first model live',
      'AI tools masterclass',
      'GitHub project setup',
      'Workshop certificate',
    ],
    featured: true,
    cta:      'Book Bootcamp',
  },
  {
    name:     'Full AI Course',
    price:    '4,999',
    duration: '12 Hours (4 sessions)',
    capacity: 'Up to 50 students',
    desc:     'End-to-end series — from basics to deployed AI app.',
    features: [
      'Full-stack AI app development',
      'ML pipeline & model training',
      'Cloud deployment (Vercel/Render)',
      'Complete project building',
      'Doubt-clearing support',
      'Official certificate + LOR',
      'GitHub portfolio review',
    ],
    featured: false,
    cta:      'Book Full Course',
  },
]

export default function Pricing() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="pricing" ref={ref} className="py-24" style={{ background: 'var(--bg-white)' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <div className="animate-in mb-14 text-center">
          <span className="section-label">Pricing</span>
          <h2 className="section-title">Transparent Workshop Packages</h2>
          <div className="divider mx-auto" />
          <p className="section-sub mx-auto text-center">
            No hidden costs. No per-student fees. One flat price for your entire college batch.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 items-start">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className={`animate-in rounded-xl2 border flex flex-col overflow-hidden
                          transition-all duration-300 hover:shadow-card-hover
                          ${plan.featured
                            ? 'border-orange-300 shadow-orange bg-white ring-1 ring-orange-200 scale-[1.02]'
                            : 'border-grey-200 bg-white shadow-card'
                          }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Featured ribbon */}
              {plan.featured && (
                <div className="bg-orange-500 text-white text-xs font-semibold text-center py-2
                                tracking-wider uppercase font-mono">
                  Most Popular
                </div>
              )}

              <div className="p-6 flex flex-col flex-1 gap-6">
                {/* Header */}
                <div>
                  <h3 className="font-heading font-bold text-grey-900 text-lg mb-1">{plan.name}</h3>
                  <p className="text-sm text-grey-500">{plan.desc}</p>
                </div>

                {/* Price */}
                <div>
                  <div className="flex items-end gap-1">
                    <span className="text-sm text-grey-400 mb-1">₹</span>
                    <span className="font-heading font-bold text-4xl text-grey-900 leading-none">
                      {plan.price}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-col gap-0.5">
                    <span className="text-xs text-grey-400">{plan.duration}</span>
                    <span className="text-xs text-grey-400">{plan.capacity}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="flex flex-col gap-2.5 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-grey-600">
                      <Check size={14} className="text-orange-500 mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#booking"
                  className={`w-full flex items-center justify-center gap-2 py-3
                              rounded-lg text-sm font-semibold transition-all duration-200
                              ${plan.featured
                                ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange'
                                : 'bg-grey-100 text-grey-800 hover:bg-grey-200 border border-grey-200'
                              }`}
                >
                  {plan.cta} <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="animate-in text-center text-xs text-grey-400 mt-8 font-mono">
          Custom pricing available for multi-day series, government colleges, and NGOs. 
          <a href="#contact" className="text-orange-500 hover:underline ml-1">Get in touch →</a>
        </p>

      </div>
    </section>
  )
}
