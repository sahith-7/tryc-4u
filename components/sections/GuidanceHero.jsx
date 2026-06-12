'use client'
import { useEffect, useRef } from 'react'
import { ArrowRight, Target } from 'lucide-react'

export default function GuidanceHero() {
  const ref = useRef(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.hero-anim')
    els?.forEach((el, i) => setTimeout(() => { el.style.opacity='1'; el.style.transform='none' }, 100*i))
  }, [])

  return (
    <section ref={ref} className="relative min-h-[70vh] flex items-center pt-16 overflow-hidden" style={{ background: 'var(--bg-white)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage:'linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)',
        backgroundSize:'48px 48px', opacity:0.5
      }}/>
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none" style={{ background:'rgba(244,123,32,0.05)' }}/>
      <div className="relative max-w-6xl mx-auto px-6 md:px-10 py-20 w-full text-center">
        <div className="hero-anim inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border mx-auto"
          style={{ background:'#FEF3EA',borderColor:'#FDE0C5',opacity:0,transform:'translateY(14px)',transition:'all 0.5s ease' }}>
          <Target size={13} className="text-orange-500" />
          <span className="text-orange-600 text-xs font-semibold tracking-wide font-mono">Personal Student Guidance</span>
        </div>
        <h1 className="hero-anim mb-4 max-w-3xl mx-auto"
          style={{ fontFamily:'var(--font-sora)',fontSize:'clamp(2rem,4.5vw,3.5rem)',fontWeight:800,lineHeight:1.1,letterSpacing:'-0.03em',color:'var(--text-primary)',opacity:0,transform:'translateY(14px)',transition:'all 0.5s ease' }}>
          From Student to<br /><span className="text-orange-500">Career-Ready Professional</span>
        </h1>
        <p className="hero-anim text-lg leading-relaxed mb-8 max-w-xl mx-auto" style={{ color:'var(--text-secondary)',opacity:0,transform:'translateY(14px)',transition:'all 0.5s ease' }}>
          Personalised guidance for hackathons, resume building, AI tools, and career decisions — so you stop guessing and start executing.
        </p>
        <div className="hero-anim flex flex-wrap gap-3 justify-center" style={{ opacity:0,transform:'translateY(14px)',transition:'all 0.5s ease' }}>
          <a href="#guidance-services" className="btn-primary">Explore Services <ArrowRight size={15}/></a>
          <a href="https://wa.me/918919439355?text=Hi%20Sahith%21%20I%20am%20a%20student%20looking%20for%20guidance.%20Can%20you%20help%20me%3F" target="_blank" rel="noreferrer" className="btn-secondary">Chat on WhatsApp</a>
        </div>
        <div className="hero-anim grid grid-cols-3 gap-4 max-w-sm mx-auto mt-12" style={{ opacity:0,transform:'translateY(14px)',transition:'all 0.5s ease' }}>
          {[['500+','Students Mentored'],['92%','Placement Rate'],['4.9★','Avg Rating']].map(([v,l])=>(
            <div key={l} className="card p-4 text-center">
              <div className="font-heading font-bold text-xl text-orange-500">{v}</div>
              <div className="text-xs mt-0.5" style={{ color:'var(--text-tertiary)' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
