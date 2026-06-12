'use client'
import { useEffect, useRef } from 'react'
import { Check, ArrowRight } from 'lucide-react'

const PLANS = [
  {
    name: 'Starter', price: '7,999', duration: '3–4 Days',
    desc: 'Perfect for small businesses wanting an online presence.',
    features: ['Up to 5 pages','Mobile responsive','WhatsApp CTA button','Contact form','Google Maps embed','Basic SEO setup','1 revision round','Free domain setup guide'],
    featured: false,
  },
  {
    name: 'Business', price: '14,999', duration: '5–7 Days',
    desc: 'Full-featured site with booking, gallery, and analytics.',
    features: ['Up to 10 pages','Everything in Starter','Online booking / enquiry system','Photo & video gallery','Google Analytics setup','Social media links','3 revision rounds','1 month free support','Performance optimised'],
    featured: true,
  },
  {
    name: 'Premium', price: '24,999', duration: '10–14 Days',
    desc: 'Custom web app with admin panel and advanced features.',
    features: ['Unlimited pages','Everything in Business','Admin dashboard','Blog / news section','Payment integration (UPI/Razorpay)','Email notifications','SEO + sitemap + robots.txt','6 months support','Speed & Core Web Vitals optimised'],
    featured: false,
  },
]

export default function FreelancePricing() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.08 })
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="freelance-pricing" ref={ref} className="py-24 section-bg">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="animate-in mb-14 text-center">
          <span className="section-label">Pricing</span>
          <h2 className="section-title">Freelance Website Packages</h2>
          <div className="divider mx-auto" />
          <p className="section-sub mx-auto text-center">Flat pricing. No hidden costs. 50% upfront, 50% on delivery.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 items-start">
          {PLANS.map((plan, i) => (
            <div key={plan.name} className={`animate-in rounded-2xl border flex flex-col overflow-hidden transition-all duration-300 hover:shadow-card-hover
              ${plan.featured ? 'ring-1 ring-orange-300 shadow-orange scale-[1.02]' : 'shadow-card'}`}
              style={{ background: 'var(--bg-white)', borderColor: plan.featured ? '#F47B20' : 'var(--border)', transitionDelay: `${i * 80}ms` }}>
              {plan.featured && <div className="bg-orange-500 text-white text-xs font-semibold text-center py-2 tracking-wider uppercase font-mono">Most Popular</div>}
              <div className="p-6 flex flex-col flex-1 gap-5">
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1" style={{ color: 'var(--text-primary)' }}>{plan.name}</h3>
                  <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>{plan.desc}</p>
                </div>
                <div>
                  <div className="flex items-end gap-1">
                    <span className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>₹</span>
                    <span className="font-heading font-bold text-4xl leading-none" style={{ color: 'var(--text-primary)' }}>{plan.price}</span>
                  </div>
                  <div className="text-xs mt-1.5" style={{ color: 'var(--text-tertiary)' }}>{plan.duration} · Includes all revisions listed</div>
                </div>
                <ul className="flex flex-col gap-2.5 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <Check size={13} className="text-orange-500 mt-0.5 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <a href="/#contact" className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all duration-200
                  ${plan.featured ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange' : 'hover:opacity-80'}`}
                  style={!plan.featured ? { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)' } : {}}>
                  Get Started <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
        <p className="animate-in text-center text-xs mt-8 font-mono" style={{ color: 'var(--text-tertiary)' }}>
          All prices are starting points. Final quote depends on features & complexity.
          <a href="/#contact" className="text-orange-500 hover:underline ml-1">Request custom quote →</a>
        </p>
      </div>
    </section>
  )
}
