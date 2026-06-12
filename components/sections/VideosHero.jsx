'use client'
import { useEffect, useRef } from 'react'
import { Play } from 'lucide-react'

export default function VideosHero() {
  const ref = useRef(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.hero-anim')
    els?.forEach((el, i) => setTimeout(() => { el.style.opacity='1'; el.style.transform='none' }, 100*i))
  }, [])

  return (
    <section ref={ref} className="relative pt-28 pb-16 text-center overflow-hidden" style={{ background:'var(--bg-white)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage:'linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)',
        backgroundSize:'48px 48px', opacity:0.5
      }}/>
      <div className="relative max-w-4xl mx-auto px-6 md:px-10">
        <div className="hero-anim inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
          style={{ background:'#FEF3EA',borderColor:'#FDE0C5',opacity:0,transform:'translateY(14px)',transition:'all 0.5s ease' }}>
          <Play size={12} className="text-orange-500" fill="#F47B20" />
          <span className="text-orange-600 text-xs font-semibold tracking-wide font-mono">Workshop Recordings</span>
        </div>
        <h1 className="hero-anim mb-4"
          style={{ fontFamily:'var(--font-sora)',fontSize:'clamp(2rem,4.5vw,3.25rem)',fontWeight:800,lineHeight:1.1,letterSpacing:'-0.03em',color:'var(--text-primary)',opacity:0,transform:'translateY(14px)',transition:'all 0.5s ease' }}>
          TRY-C Workshop <span className="text-orange-500">Video Library</span>
        </h1>
        <p className="hero-anim text-base leading-relaxed max-w-xl mx-auto" style={{ color:'var(--text-secondary)',opacity:0,transform:'translateY(14px)',transition:'all 0.5s ease' }}>
          Watch real workshop sessions from colleges across Uttarakhand. AI, full-stack, deployment, and career guidance — all recorded live.
        </p>
      </div>
    </section>
  )
}
