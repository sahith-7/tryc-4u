'use client'

import { useState, useRef, useEffect } from 'react'
import { createBooking } from '@/lib/api'
import { CheckCircle2, Loader2, Info } from 'lucide-react'
import toast from 'react-hot-toast'

const WORKSHOPS = [
  { label: 'Intro to AI — ₹999',       amount: 999 },
  { label: 'AI + ML Bootcamp — ₹1,999', amount: 1999 },
  { label: 'Full AI Course — ₹4,999',   amount: 4999 },
  { label: 'Custom Workshop',            amount: 0 },
]

const STEPS = [
  { n: '01', t: 'Submit Form',          d: 'Fill college & workshop details below' },
  { n: '02', t: 'Get Payment QR',       d: 'Dynamic UPI QR generated instantly' },
  { n: '03', t: 'Pay via GPay / PhonePe', d: 'Scan & pay directly to trainer account' },
  { n: '04', t: 'Confirm Booking',      d: 'Upload screenshot → slot confirmed in 2 hrs' },
]

export default function Booking() {
  const ref     = useRef(null)
  const [loading, setLoading] = useState(false)
  const [booking, setBooking] = useState(null)       // confirmed booking data
  const [form, setForm]       = useState({
    collegeName: '', coordinator: '', email: '',
    phone: '', workshopType: '', date: '', students: '', notes: '',
  })

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.06 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      // Try API — fall back to demo mode if backend not connected
      let data
      try {
        const res = await createBooking(form)
        data = res.data
      } catch {
        // Demo fallback
        const ws  = WORKSHOPS.find(w => w.label === form.workshopType) || WORKSHOPS[1]
        const id  = 'TRC-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000))
        data = { bookingId: id, amount: ws.amount, workshopType: form.workshopType, status: 'pending' }
      }
      setBooking(data)
      toast.success('Booking received! Scroll down for your payment QR.')
    } catch (err) {
      toast.error('Something went wrong. Please try WhatsApp.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="booking" ref={ref} className="py-24" style={{ background: 'var(--bg-white)' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <div className="animate-in mb-14">
          <span className="section-label">Book a Workshop</span>
          <h2 className="section-title">Reserve Your College Slot</h2>
          <div className="divider" />
          <p className="section-sub">
            Fill the form — you'll get a UPI payment QR code instantly.
            Slot is confirmed once payment is verified.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-10 items-start">

          {/* Form — 3 cols */}
          <div className="md:col-span-3 animate-in">
            {booking ? (
              /* Success state */
              <div className="card p-8 text-center flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-green-50 border border-green-100
                                flex items-center justify-center">
                  <CheckCircle2 size={28} className="text-green-500" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-grey-900 text-lg mb-1">
                    Booking Received!
                  </h3>
                  <p className="text-sm text-grey-500">
                    Your booking ID is{' '}
                    <span className="font-mono text-orange-500">{booking.bookingId}</span>
                  </p>
                </div>
                <div className="w-full p-4 bg-grey-50 rounded-xl border border-grey-150 text-sm text-grey-600">
                  Scroll to the <strong>Payment section</strong> below to scan the UPI QR code
                  and complete your booking. Amount: <strong>₹{booking.amount?.toLocaleString()}</strong>
                </div>
                <button
                  onClick={() => setBooking(null)}
                  className="btn-ghost text-sm"
                >
                  Submit another booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-6 md:p-8 flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-grey-600 font-mono uppercase tracking-wider">
                      College Name *
                    </label>
                    <input
                      className="input-field"
                      placeholder="e.g. Graphic Era University"
                      value={form.collegeName}
                      onChange={e => set('collegeName', e.target.value)}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-grey-600 font-mono uppercase tracking-wider">
                      Coordinator Name *
                    </label>
                    <input
                      className="input-field"
                      placeholder="Your full name"
                      value={form.coordinator}
                      onChange={e => set('coordinator', e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-grey-600 font-mono uppercase tracking-wider">
                      Email *
                    </label>
                    <input
                      type="email" className="input-field"
                      placeholder="coordinator@college.edu"
                      value={form.email}
                      onChange={e => set('email', e.target.value)}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-grey-600 font-mono uppercase tracking-wider">
                      Phone *
                    </label>
                    <input
                      type="tel" className="input-field"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={e => set('phone', e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-grey-600 font-mono uppercase tracking-wider">
                    Workshop Type *
                  </label>
                  <select
                    className="input-field"
                    value={form.workshopType}
                    onChange={e => set('workshopType', e.target.value)}
                    required
                  >
                    <option value="">Select a workshop package</option>
                    {WORKSHOPS.map(w => (
                      <option key={w.label} value={w.label}>{w.label}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-grey-600 font-mono uppercase tracking-wider">
                      Preferred Date *
                    </label>
                    <input
                      type="date" className="input-field"
                      min={new Date().toISOString().split('T')[0]}
                      value={form.date}
                      onChange={e => set('date', e.target.value)}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-grey-600 font-mono uppercase tracking-wider">
                      No. of Students *
                    </label>
                    <input
                      type="number" className="input-field"
                      placeholder="e.g. 60" min="20"
                      value={form.students}
                      onChange={e => set('students', e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-grey-600 font-mono uppercase tracking-wider">
                    Special Requirements
                  </label>
                  <textarea
                    className="input-field resize-none"
                    rows={3}
                    placeholder="Projector, computer lab, specific topics, venue notes..."
                    value={form.notes}
                    onChange={e => set('notes', e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center py-3.5 text-sm"
                >
                  {loading ? (
                    <><Loader2 size={15} className="animate-spin" /> Generating QR...</>
                  ) : (
                    'Submit & Get Payment QR →'
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Steps — 2 cols */}
          <div className="md:col-span-2 animate-in delay-200 flex flex-col gap-4">
            <h3 className="text-xs font-mono text-grey-400 tracking-widest uppercase mb-1">
              How It Works
            </h3>
            {STEPS.map(s => (
              <div key={s.n} className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg bg-orange-500 text-white flex-shrink-0
                                flex items-center justify-center text-xs font-bold font-mono">
                  {s.n}
                </div>
                <div>
                  <div className="text-sm font-semibold text-grey-800">{s.t}</div>
                  <div className="text-xs text-grey-500 mt-0.5">{s.d}</div>
                </div>
              </div>
            ))}

            <div className="mt-2 p-4 bg-orange-50 border border-orange-100 rounded-xl
                            flex gap-2.5 text-xs text-orange-700">
              <Info size={14} className="flex-shrink-0 mt-0.5" />
              <span>
                Slot is only confirmed after payment verification.
                Advance booking must be done <strong>7 days prior</strong>.
                Travel charges included for Uttarakhand locations.
              </span>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-3 mt-1">
              {[
                { v: '2 hrs',       l: 'Confirmation time' },
                { v: '20+',         l: 'Min. students' },
                { v: '100%',        l: 'Certificate included' },
                { v: 'Free',        l: 'Travel (Uttarakhand)' },
              ].map(s => (
                <div key={s.l} className="card p-3 text-center">
                  <div className="font-heading font-bold text-orange-500 text-base">{s.v}</div>
                  <div className="text-2xs text-grey-400 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
