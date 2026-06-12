'use client'

import { useEffect, useRef, useState } from 'react'
import { Megaphone, Star, Zap, Eye, PhoneCall, ArrowRight, Play, X, Check } from 'lucide-react'

const WA = '918919439355'

// ── Sample ads — replace with your real client ads ─────────────────
// To add a real ad: copy one object below and fill in the details.
// For video ads: add youtubeId. For image ads: add imgSrc (put image in public/ads/).
const SAMPLE_ADS = [
  {
    id: 1,
    type:    'video',
    label:   'Featured Spotlight',
    badge:   '🔥 Hot',
    brand:   'FitZone Gym',           // ← Replace with real client name
    tagline: 'Transform Your Body in 30 Days',
    desc:    'State-of-the-art gym in Dehradun. 3 personal trainers, diet plans, 24/7 access.',
    youtubeId: 'dQw4w9WgXcQ',         // ← Replace with real YouTube video ID
    cta:     'Join Now — First Month Free',
    ctaHref: 'https://wa.me/918919439355?text=Hi!%20I%20saw%20your%20ad%20on%20TRY-C.%20I%20am%20interested%20in%20your%20gym%20services.',  // ← Real business WhatsApp
    color:   'from-orange-500 to-red-500',
  },
  {
    id: 2,
    type:    'image',
    label:   'Business Card Ad',
    badge:   '⭐ Premium',
    brand:   'MindSpace Coaching',    // ← Replace with real client name
    tagline: 'IIT-JEE & NEET Coaching',
    desc:    'Expert faculty, small batches, 95% success rate. Admissions open for 2025.',
    imgSrc:  '/ads/ad2.jpg',          // ← Put image in frontend/public/ads/ad2.jpg
    cta:     'Book Free Demo Class',
    ctaHref: 'https://wa.me/918919439355',
    color:   'from-blue-500 to-purple-600',
  },
  {
    id: 3,
    type:    'image',
    label:   'Business Card Ad',
    badge:   null,
    brand:   'Spice Route Restaurant', // ← Replace
    tagline: 'Authentic North Indian Cuisine',
    desc:    'Family dining, private events, home delivery. Rated 4.8★ on Swiggy.',
    imgSrc:  '/ads/ad3.jpg',           // ← Put image in frontend/public/ads/ad3.jpg
    cta:     'Book a Table',
    ctaHref: 'https://wa.me/918919439355',
    color:   'from-green-500 to-teal-600',
  },
  {
    id: 4,
    type:    'image',
    label:   'Banner Ad',
    badge:   '🆕 New',
    brand:   'GlowUp Salon',          // ← Replace
    tagline: 'Premium Salon & Spa Services',
    desc:    'Bridal packages, hair treatment, skin care. Walk-in welcome. Rishikesh Road.',
    imgSrc:  '/ads/ad4.jpg',
    cta:     'Get 20% Off Today',
    ctaHref: 'https://wa.me/918919439355',
    color:   'from-pink-500 to-rose-500',
  },
]

// ── Ad packages ────────────────────────────────────────────────────
const PACKAGES = [
  {
    name:    'Banner Ad',
    price:   '₹999',
    period:  '/month',
    icon:    Eye,
    color:   'bg-blue-50 text-blue-600 border-blue-100',
    desc:    'Static banner shown in the ads section',
    features:['1 image or text banner','Link to your WhatsApp/website','Shown to all visitors','Analytics on request'],
    featured: false,
  },
  {
    name:    'Business Card Ad',
    price:   '₹1,999',
    period:  '/month',
    icon:    Star,
    color:   'bg-orange-50 text-orange-500 border-orange-100',
    desc:    'Full card with photo, description & CTA button',
    features:['Image + description card','Custom tagline & CTA button','Link to your business','Priority placement','Monthly performance report'],
    featured: true,
  },
  {
    name:    'Video Spotlight',
    price:   '₹2,999',
    period:  '/month',
    icon:    Play,
    color:   'bg-purple-50 text-purple-500 border-purple-100',
    desc:    'YouTube video embedded — maximum impact',
    features:['YouTube video embedded','Top placement in section','Your brand name + tagline','CTA button to WhatsApp','Weekly view count update'],
    featured: false,
  },
]

// ── Video modal ─────────────────────────────────────────────────────
function VideoModal({ youtubeId, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)' }} onClick={onClose}>
      <div className="w-full max-w-2xl rounded-2xl overflow-hidden" onClick={e => e.stopPropagation()}
        style={{ background: 'var(--bg-white)' }}>
        <div className="relative" style={{ paddingBottom: '56.25%' }}>
          <iframe className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
            title="Ad video" frameBorder="0" allowFullScreen
            allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture" />
        </div>
        <div className="flex justify-end p-3">
          <button onClick={onClose} className="btn-ghost text-sm flex items-center gap-1">
            <X size={14} /> Close
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Single Ad Card ──────────────────────────────────────────────────
function AdCard({ ad }) {
  const [playing, setPlaying] = useState(false)
  const [imgError, setImgError] = useState(false)

  return (
    <>
      <div className="card overflow-hidden group flex flex-col">
        {/* Ad thumb */}
        <div className={`relative h-40 bg-gradient-to-br ${ad.color} flex items-center justify-center overflow-hidden`}>
          {/* Image ads */}
          {ad.type === 'image' && !imgError && (
            <img src={ad.imgSrc} alt={ad.brand}
              className="w-full h-full object-cover"
              onError={() => setImgError(true)} />
          )}
          {/* Fallback / Video overlay */}
          {(ad.type === 'video' || imgError) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-2">
              <div className="text-2xl font-heading font-bold opacity-90">{ad.brand}</div>
              <div className="text-sm opacity-70">{ad.tagline}</div>
            </div>
          )}
          {/* Video play button */}
          {ad.type === 'video' && (
            <button onClick={() => setPlaying(true)}
              className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors">
              <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play size={20} className="text-grey-900 ml-1" fill="currentColor" />
              </div>
            </button>
          )}
          {/* Labels */}
          <div className="absolute top-2 left-2 flex gap-1.5">
            <span className="text-2xs font-mono font-bold px-2 py-0.5 rounded-full bg-black/40 text-white backdrop-blur-sm">
              {ad.label}
            </span>
            {ad.badge && (
              <span className="text-2xs font-bold px-2 py-0.5 rounded-full bg-white/90 text-grey-800">
                {ad.badge}
              </span>
            )}
          </div>
          {/* Sample watermark */}
          <div className="absolute bottom-2 right-2 text-2xs font-mono text-white/60 bg-black/30 px-1.5 py-0.5 rounded">
            SAMPLE AD
          </div>
        </div>

        {/* Body */}
        <div className="p-4 flex flex-col gap-2 flex-1">
          <div>
            <h3 className="font-heading font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{ad.brand}</h3>
            <p className="text-xs font-semibold text-orange-500 mt-0.5">{ad.tagline}</p>
          </div>
          <p className="text-xs leading-relaxed flex-1" style={{ color: 'var(--text-secondary)' }}>{ad.desc}</p>
          <a href={ad.ctaHref} target="_blank" rel="noreferrer"
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold bg-orange-500 text-white hover:bg-orange-600 transition-colors mt-auto">
            {ad.cta} <ArrowRight size={12} />
          </a>
        </div>
      </div>

      {playing && <VideoModal youtubeId={ad.youtubeId} onClose={() => setPlaying(false)} />}
    </>
  )
}

// ── Main Section ────────────────────────────────────────────────────
export default function AIAds() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.06 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const bookMsg = encodeURIComponent(
    `Hi Sahith! I want to advertise my business on TRY-C website.%0A%0ABusiness Name: %0AType of Ad: %0AWebsite/WhatsApp: %0ABudget: `
  )

  return (
    <section id="ai-ads" ref={ref} className="py-24 section-bg-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="animate-in mb-12">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <span className="section-label">Advertise Here</span>
              <h2 className="section-title">Reach 1,200+ Students & Professionals</h2>
              <div className="divider" />
              <p className="section-sub">
                Promote your gym, restaurant, coaching centre, or any business directly to
                TRY-C's audience of college students, faculty, and tech professionals across Uttarakhand.
              </p>
            </div>
            <a href={`https://wa.me/${WA}?text=${bookMsg}`} target="_blank" rel="noreferrer"
              className="btn-primary flex-shrink-0">
              <Megaphone size={15} /> Book Your Ad Slot
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-8 max-w-sm">
            {[
              { v: '1,200+', l: 'Monthly visitors' },
              { v: '15+',    l: 'Colleges reached' },
              { v: '3 slots',l: 'Currently available' },
            ].map(s => (
              <div key={s.l} className="card p-3 text-center">
                <div className="font-heading font-bold text-lg text-orange-500">{s.v}</div>
                <div className="text-2xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sample ads grid */}
        <div className="animate-in delay-100 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold text-base" style={{ color: 'var(--text-primary)' }}>
              Live Ads
            </h3>
            <span className="text-xs font-mono px-3 py-1 rounded-full border"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-tertiary)' }}>
              Sample / Demo
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SAMPLE_ADS.map((ad, i) => (
              <div key={ad.id} className="animate-in" style={{ transitionDelay: `${i * 60}ms` }}>
                <AdCard ad={ad} />
              </div>
            ))}
          </div>
        </div>

        {/* Note for developer */}
        <div className="animate-in mb-12 p-4 rounded-xl border-2 border-dashed flex items-start gap-3"
          style={{ borderColor: 'var(--border-md)', background: 'var(--surface)' }}>
          <Zap size={16} className="text-orange-500 mt-0.5 flex-shrink-0" />
          <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>To add real client ads:</strong>
            {' '}Open <code className="font-mono text-orange-500 bg-orange-50 px-1 rounded">components/sections/AIAds.jsx</code>
            {' '}→ find the <code className="font-mono text-orange-500">SAMPLE_ADS</code> array
            → replace the placeholder values with your real client's brand, tagline, description, YouTube ID or image path.
            Put ad images in <code className="font-mono text-orange-500">frontend/public/ads/</code> folder.
          </div>
        </div>

        {/* Ad packages */}
        <div className="animate-in delay-200">
          <h3 className="font-heading font-semibold text-xl mb-2" style={{ color: 'var(--text-primary)' }}>
            Ad Packages
          </h3>
          <p className="text-sm mb-8" style={{ color: 'var(--text-secondary)' }}>
            Simple monthly pricing. WhatsApp me to book a slot — limited spots available.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {PACKAGES.map((pkg, i) => (
              <div key={pkg.name} className={`animate-in rounded-2xl border flex flex-col overflow-hidden transition-all duration-300 hover:shadow-card-hover
                ${pkg.featured ? 'ring-1 ring-orange-300 shadow-orange scale-[1.02]' : 'shadow-card'}`}
                style={{ background: 'var(--bg-white)', borderColor: pkg.featured ? '#F47B20' : 'var(--border)', transitionDelay: `${i * 80}ms` }}>
                {pkg.featured && (
                  <div className="bg-orange-500 text-white text-xs font-semibold text-center py-1.5 tracking-wider uppercase font-mono">
                    Most Popular
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1 gap-4">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${pkg.color}`}>
                    <pkg.icon size={18} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-base" style={{ color: 'var(--text-primary)' }}>{pkg.name}</h4>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{pkg.desc}</p>
                  </div>
                  <div>
                    <span className="font-heading font-bold text-3xl text-orange-500">{pkg.price}</span>
                    <span className="text-sm ml-1" style={{ color: 'var(--text-tertiary)' }}>{pkg.period}</span>
                  </div>
                  <ul className="flex flex-col gap-2 flex-1">
                    {pkg.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        <Check size={12} className="text-orange-500 mt-0.5 flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <a href={`https://wa.me/${WA}?text=${bookMsg}`} target="_blank" rel="noreferrer"
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all
                      ${pkg.featured ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange' : ''}`}
                    style={!pkg.featured ? { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)' } : {}}>
                    <PhoneCall size={13} /> Book This Slot
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
