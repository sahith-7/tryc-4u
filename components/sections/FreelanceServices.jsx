'use client'
import { useEffect, useRef } from 'react'
import { Dumbbell, UtensilsCrossed, BookOpen, Briefcase, Heart, Home, Scissors, Users } from 'lucide-react'

const SERVICES = [
  {
    icon: Dumbbell, label: 'Gym & Fitness',
    color: 'bg-orange-50 text-orange-500 border-orange-100',
    features: ['Membership plans page','Trainer profiles','Class schedule','BMI calculator','Instagram feed','WhatsApp enquiry'],
    from: '₹8,000',
  },
  {
    icon: UtensilsCrossed, label: 'Restaurant & Café',
    color: 'bg-red-50 text-red-500 border-red-100',
    features: ['Digital menu with photos','Online table booking','Delivery redirect (Swiggy/Zomato)','Google Maps embed','Events & offers page','Review section'],
    from: '₹9,000',
  },
  {
    icon: BookOpen, label: 'Coaching Centre',
    color: 'bg-blue-50 text-blue-500 border-blue-100',
    features: ['Courses & batches page','Faculty profiles','Results showcase','Online admission form','Fee structure','WhatsApp bot link'],
    from: '₹10,000',
  },
  {
    icon: Briefcase, label: 'Consultancy',
    color: 'bg-purple-50 text-purple-500 border-purple-100',
    features: ['Services overview','Team profiles','Case studies','Client logos','Appointment booking','Lead capture form'],
    from: '₹12,000',
  },
  {
    icon: Heart, label: 'Clinic & Hospital',
    color: 'bg-green-50 text-green-500 border-green-100',
    features: ['Doctor profiles','OPD timing','Online appointment','Specialities list','Patient testimonials','Emergency contact'],
    from: '₹11,000',
  },
  {
    icon: Home, label: 'Real Estate',
    color: 'bg-yellow-50 text-yellow-600 border-yellow-100',
    features: ['Property listings','Image gallery','Location map','EMI calculator','Enquiry form','WhatsApp CTA'],
    from: '₹14,000',
  },
  {
    icon: Scissors, label: 'Salon & Spa',
    color: 'bg-pink-50 text-pink-500 border-pink-100',
    features: ['Services & pricing menu','Before/after gallery','Appointment booking','Staff profiles','Offers & packages','Review embed'],
    from: '₹7,500',
  },
  {
    icon: Users, label: 'NGO & Trust',
    color: 'bg-teal-50 text-teal-600 border-teal-100',
    features: ['Mission & vision','Impact numbers','Donation page (UPI/Razorpay)','Volunteer form','Photo gallery','Annual report link'],
    from: '₹6,500',
  },
]

export default function FreelanceServices() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.06 })
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="freelance-services" ref={ref} className="py-24 section-bg-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="animate-in mb-12">
          <span className="section-label">What I Build</span>
          <h2 className="section-title">Website Types I Specialise In</h2>
          <div className="divider" />
          <p className="section-sub">Every website is custom-built — no templates, no page builders. Clean code, fast load, mobile-first.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map(({ icon: Icon, label, color, features, from }, i) => (
            <div key={label} className="animate-in card p-5 flex flex-col gap-4 group"
              style={{ transitionDelay: `${i * 50}ms` }}>
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${color} transition-transform duration-300 group-hover:scale-110`}>
                <Icon size={18} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>{label}</h3>
                <div className="text-xs font-semibold text-orange-500">Starting {from}</div>
              </div>
              <ul className="flex flex-col gap-1.5 flex-1">
                {features.map(f => (
                  <li key={f} className="flex items-start gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <span className="text-orange-400 mt-0.5 flex-shrink-0">→</span> {f}
                  </li>
                ))}
              </ul>
              <a href="/#contact" className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors mt-auto">
                Get Quote →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
