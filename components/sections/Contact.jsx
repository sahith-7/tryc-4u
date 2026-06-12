'use client'

import { useEffect, useRef, useState } from 'react'
import { Send, Loader2, MessageCircle, Mail, Linkedin, Github, Instagram } from 'lucide-react'
import { sendMessage } from '@/lib/api'
import toast from 'react-hot-toast'

const LINKS = [
  { icon: MessageCircle, label: 'WhatsApp',  sub: '+91 89194 39355 · Fastest response',  href: 'https://wa.me/918919439355?text=Hi%20Sahith!%20I%20visited%20TRY-C%20and%20want%20to%20get%20in%20touch%20about%20your%20services.', color: 'hover:border-green-300 hover:text-green-600' },
  { icon: Mail,          label: 'Email',     sub: 'sahithkali@gmail.com',                      href: 'mailto:sahithkali@gmail.com',       color: 'hover:border-orange-300 hover:text-orange-500' },
  { icon: Linkedin,      label: 'LinkedIn',  sub: 'linkedin.com/in/sahith-kali-85a5b7354',         href: 'https://www.linkedin.com/in/sahith-kali-85a5b7354',         color: 'hover:border-blue-300 hover:text-blue-600' },
  { icon: Github,        label: 'GitHub',    sub: 'github.com/sahith-kali',                  href: 'https://github.com/sahith-7',           color: 'hover:border-grey-400 hover:text-grey-900' },
  { icon: Instagram,     label: 'Instagram', sub: '@tryc_4u · Workshop reels & updates',  href: 'https://www.instagram.com/tryc_4u/',        color: 'hover:border-pink-300 hover:text-pink-500' },
]

export default function Contact() {
  const ref = useRef(null)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await sendMessage(form)
      toast.success('Message sent! I\'ll reply within a few hours.')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      toast.error('Could not send. Please WhatsApp directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" ref={ref} className="border-t border-grey-150 py-24" style={{ background: 'var(--surface)' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <div className="animate-in mb-14">
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let's Connect</h2>
          <div className="divider" />
          <p className="section-sub">
            Ready to bring hands-on AI learning to your college? Reach out on any channel.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Links */}
          <div className="animate-in flex flex-col gap-3">
            <h3 className="text-xs font-mono text-grey-400 tracking-widest uppercase mb-1">
              Direct Channels
            </h3>
            {LINKS.map(({ icon: Icon, label, sub, href, color }) => (
              <a
                key={label}
                href={href}
                target="_blank" rel="noreferrer"
                className={`flex items-center gap-4 p-4 bg-white border border-grey-200
                            rounded-xl shadow-card transition-all duration-200
                            hover:shadow-card-hover ${color}`}
              >
                <div className="w-10 h-10 rounded-xl bg-grey-50 border border-grey-200
                                flex items-center justify-center flex-shrink-0">
                  <Icon size={17} />
                </div>
                <div>
                  <div className="font-semibold text-sm text-grey-900">{label}</div>
                  <div className="text-xs text-grey-400 mt-0.5">{sub}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Form */}
          <div className="animate-in delay-200">
            <h3 className="text-xs font-mono text-grey-400 tracking-widest uppercase mb-4">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="card p-6 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="input-field"
                  placeholder="Your name"
                  value={form.name}
                  onChange={e => set('name', e.target.value)}
                  required
                />
                <input
                  type="email" className="input-field"
                  placeholder="Your email"
                  value={form.email}
                  onChange={e => set('email', e.target.value)}
                  required
                />
              </div>
              <input
                className="input-field"
                placeholder="Subject — e.g. Workshop Enquiry"
                value={form.subject}
                onChange={e => set('subject', e.target.value)}
              />
              <textarea
                className="input-field resize-none"
                rows={4}
                placeholder="Tell me about your college, student count, and what you're looking for..."
                value={form.message}
                onChange={e => set('message', e.target.value)}
                required
              />
              <button
                type="submit" disabled={loading}
                className="btn-primary w-full justify-center"
              >
                {loading
                  ? <><Loader2 size={15} className="animate-spin" /> Sending...</>
                  : <><Send size={14} /> Send Message</>
                }
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}
