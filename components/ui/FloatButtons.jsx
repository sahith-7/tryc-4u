'use client'

import { useEffect, useState } from 'react'
import { MessageCircle, Calendar, ArrowUp } from 'lucide-react'

export function FloatButtons() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex flex-col gap-3
                     transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-11 h-11 rounded-xl bg-white border border-grey-200 shadow-card-hover
                   flex items-center justify-center text-grey-500
                   hover:border-grey-300 hover:text-grey-800 transition-all"
        title="Back to top"
      >
        <ArrowUp size={16} />
      </button>

      {/* WhatsApp */}
      <a
        href="https://wa.me/918919439355?text=Hi%20Sahith%21%20I%20visited%20your%20TRY-C%20website%20and%20I%20want%20to%20book%20a%20workshop%20or%20enquire%20about%20your%20services."
        target="_blank" rel="noreferrer"
        className="w-11 h-11 rounded-xl bg-[#25d366] shadow-[0_4px_16px_rgba(37,211,102,0.3)]
                   flex items-center justify-center text-white
                   hover:bg-[#1ebe5d] transition-all hover:scale-105"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={18} />
      </a>

      {/* Book */}
      <a
        href="#booking"
        className="w-11 h-11 rounded-xl bg-orange-500 shadow-orange
                   flex items-center justify-center text-white
                   hover:bg-orange-600 transition-all hover:scale-105"
        title="Book Workshop"
      >
        <Calendar size={17} />
      </a>
    </div>
  )
}

export default FloatButtons

export function ScrollProgress() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const fn = () => {
      const max = document.body.scrollHeight - window.innerHeight
      setPct(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return <div className="progress-bar" style={{ width: pct + '%' }} />
}
