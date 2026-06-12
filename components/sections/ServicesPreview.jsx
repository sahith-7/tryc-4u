'use client'
/**
 * SERVICES PREVIEW — shown on home page
 * Clean grid of service categories linking to dedicated pages.
 * TO ADD A SERVICE: copy one card object and fill in the details.
 */
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { GraduationCap, Globe, Bot, Megaphone, BookOpen, Play, ArrowRight } from 'lucide-react'

const CARDS = [
  {
    icon: GraduationCap,
    color: 'bg-orange-50 text-orange-500 border-orange-100',
    accent: '#F47B20',
    title: 'College Workshops',
    desc: 'Hands-on AI, ML, and full-stack workshops for engineering colleges. Students leave with a deployed project.',
    href: '/workshops',
    cta: 'View Workshops',
    tags: ['AI','ML','Web Dev','Career'],
  },
  {
    icon: Globe,
    color: 'bg-green-50 text-green-600 border-green-100',
    accent: '#16A34A',
    title: 'Freelance Websites',
    desc: 'Professional websites for gyms, restaurants, coaching centres, clinics, and any business. Delivered in 3–7 days.',
    href: '/freelance',
    cta: 'See Packages',
    tags: ['Gym','Restaurant','Coaching','Clinic'],
  },
  {
    icon: Bot,
    color: 'bg-purple-50 text-purple-500 border-purple-100',
    accent: '#7C3AED',
    title: 'AI Integration',
    desc: 'Add AI features to your existing website or app — chatbot, smart search, recommendations, analytics. No rebuild needed.',
    href: '/ai',
    cta: 'Explore AI Services',
    tags: ['Chatbot','Smart Search','Analytics','Recommendations'],
    badge: 'New',
  },
  {
    icon: Megaphone,
    color: 'bg-rose-50 text-rose-500 border-rose-100',
    accent: '#F43F5E',
    title: 'AI Advertisements',
    desc: 'Promote your business to 1,200+ monthly visitors — students, faculty & professionals. Banner, card, or video ads.',
    href: '/ai#ai-ads',
    cta: 'Book Ad Slot',
    tags: ['Banner','Card Ad','Video Ad'],
    badge: 'Hot',
  },
  {
    icon: BookOpen,
    color: 'bg-blue-50 text-blue-500 border-blue-100',
    accent: '#3B82F6',
    title: 'Student Guidance',
    desc: '1:1 mentorship for hackathons, resume building, career roadmap, final year projects, and AI tools mastery.',
    href: '/guidance',
    cta: 'See Guidance Plans',
    tags: ['Hackathon','Resume','Career','Projects'],
  },
  {
    icon: Play,
    color: 'bg-grey-100 text-grey-600 border-grey-200',
    accent: '#525252',
    title: 'Workshop Videos',
    desc: 'Watch recordings from past college workshops — AI, ML, deployment, web dev, and career guidance sessions.',
    href: '/videos',
    cta: 'Watch Videos',
    tags: ['AI Sessions','Web Dev','ML','Career'],
  },
]

export default function ServicesPreview() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.06 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="services" ref={ref} className="py-24 section-bg-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <div className="animate-in mb-12 text-center">
          <span className="section-label">What I Offer</span>
          <h2 className="section-title">All Services</h2>
          <div className="divider mx-auto"/>
          <p className="section-sub mx-auto text-center">
            Workshops · Freelance Builds · AI Integration · Advertisements · Student Guidance
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CARDS.map(({ icon: Icon, color, accent, title, desc, href, cta, tags, badge }, i) => (
            <div key={title} className="animate-in card p-6 flex flex-col gap-4 group"
              style={{ transitionDelay: `${i * 60}ms` }}>

              {/* Icon + badge */}
              <div className="flex items-start justify-between">
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center
                                 transition-transform duration-300 group-hover:scale-110 ${color}`}>
                  <Icon size={20} />
                </div>
                {badge && (
                  <span className="text-2xs font-bold px-2 py-0.5 rounded-full text-white font-mono"
                    style={{ background: accent }}>{badge}</span>
                )}
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className="font-heading font-bold text-base mb-2"
                  style={{ color: 'var(--text-primary)' }}>{title}</h3>
                <p className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}>{desc}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {tags.map(t => (
                  <span key={t} className="text-2xs font-mono font-semibold px-2 py-0.5 rounded"
                    style={{ background: 'var(--surface)', color: 'var(--text-tertiary)', border: '1px solid var(--border)' }}>
                    {t}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <Link href={href}
                className="flex items-center justify-between pt-3 text-sm font-semibold transition-colors duration-200"
                style={{ borderTop: '1px solid var(--border)', color: accent }}>
                {cta}
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
