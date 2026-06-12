'use client'

/**
 * ─────────────────────────────────────────────────────
 *  PAYMENT SECTION
 *  QR code is generated AUTOMATICALLY from your UPI ID.
 *  No backend needed — uses qrcode.react package.
 *
 *  TO CUSTOMISE:
 *  Line 18 → YOUR_UPI_ID  : your UPI ID
 *  Line 19 → YOUR_NAME    : your name (shown on payment)
 *  Line 20 → DEFAULT_AMT  : default amount shown on QR
 * ─────────────────────────────────────────────────────
 */

import { useEffect, useRef, useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { Shield, Upload, Check } from 'lucide-react'

// ── YOUR PAYMENT DETAILS — edit these ────────────────────
const YOUR_UPI_ID  = '8919439355@axl'      // your UPI ID
const YOUR_NAME    = 'Sahith Kali'          // your name
const DEFAULT_AMT  = 1999                   // default demo amount

// ── Workshop packages with amounts ───────────────────────
const PACKAGES = [
  { label:'Intro to AI',       amount:999  },
  { label:'AI + ML Bootcamp',  amount:1999 },
  { label:'Full AI Course',    amount:4999 },
]

// ── Build UPI deeplink (standard format) ─────────────────
const makeUPILink = (amount, note='TRY-C Workshop') =>
  `upi://pay?pa=${YOUR_UPI_ID}&pn=${encodeURIComponent(YOUR_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`

// ── Payment flow steps ────────────────────────────────────
const FLOW = [
  { icon:'🎯', t:'Select Workshop Package',    d:'Choose Intro, Bootcamp, or Full Course' },
  { icon:'📋', t:'Fill Booking Form',          d:'College details, date, student count' },
  { icon:'⚡', t:'QR Generated Instantly',     d:'Unique QR with your UPI ID + amount' },
  { icon:'📲', t:'Scan with GPay / PhonePe',   d:'Money goes directly to your account' },
  { icon:'📸', t:'Upload Payment Screenshot',  d:'Submit proof — verified within minutes' },
  { icon:'✅', t:'Booking Confirmed!',          d:'Email + workshop guide sent to college' },
]

export default function Payment() {
  const ref = useRef(null)
  const [selectedAmt, setSelectedAmt] = useState(DEFAULT_AMT)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.06 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const upiLink = makeUPILink(selectedAmt)

  return (
    <section id="payment" ref={ref} className="py-24 section-bg-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="animate-in mb-14">
          <span className="section-label">Payment</span>
          <h2 className="section-title">Simple UPI Payment</h2>
          <div className="divider"/>
          <p className="section-sub">No card details. Scan the QR with any UPI app. Money goes directly to my account.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* ── QR Card ── */}
          <div className="animate-in card p-8 flex flex-col items-center gap-6">
            <p className="text-xs font-mono tracking-widest uppercase self-start" style={{ color:'var(--text-tertiary)' }}>
              Auto-Generated UPI QR Code
            </p>

            {/* Package selector */}
            <div className="flex gap-2 flex-wrap justify-center">
              {PACKAGES.map(pkg => (
                <button key={pkg.label}
                  onClick={() => setSelectedAmt(pkg.amount)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    selectedAmt === pkg.amount
                      ? 'bg-orange-500 text-white border-orange-500'
                      : 'border-grey-200 text-grey-600 hover:border-orange-300'
                  }`}
                  style={selectedAmt !== pkg.amount ? { borderColor:'var(--border)', color:'var(--text-secondary)' } : {}}>
                  {pkg.label}
                </button>
              ))}
            </div>

            {/* QR Code — generated automatically from UPI ID */}
            <div className="bg-white p-4 rounded-2xl shadow-card">
              <QRCodeCanvas
                value={upiLink}
                size={180}
                bgColor="#ffffff"
                fgColor="#141414"
                level="M"
                includeMargin={false}
              />
            </div>

            {/* Amount */}
            <div className="text-center">
              <div className="font-heading font-bold text-3xl text-orange-500">
                ₹{selectedAmt.toLocaleString('en-IN')}
              </div>
              <p className="text-xs mt-1 font-mono" style={{ color:'var(--text-tertiary)' }}>
                {YOUR_UPI_ID} · Scan with any UPI app
              </p>
            </div>

            {/* UPI apps */}
            <div className="grid grid-cols-4 gap-2 w-full">
              {['Google Pay','PhonePe','Paytm','Any UPI'].map(app => (
                <div key={app} className="border rounded-lg py-2 flex items-center justify-center text-xs font-medium transition-all hover:border-orange-300 hover:text-orange-500 text-center"
                  style={{ borderColor:'var(--border)', color:'var(--text-secondary)' }}>
                  {app}
                </div>
              ))}
            </div>

            {/* Screenshot upload */}
            <label className="w-full border-2 border-dashed rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-orange-300 transition-all group"
              style={{ borderColor:'var(--border-md)' }}>
              <Upload size={18} className="text-orange-400 group-hover:text-orange-500"/>
              <span className="text-xs text-center" style={{ color:'var(--text-secondary)' }}>
                Upload payment screenshot to confirm booking
              </span>
              <input type="file" accept="image/*" className="hidden"/>
            </label>

            {/* Security note */}
            <div className="flex items-center gap-2 text-xs" style={{ color:'var(--text-tertiary)' }}>
              <Shield size={12}/> Payment goes directly to trainer's bank account
            </div>
          </div>

          {/* ── Flow Steps ── */}
          <div className="animate-in delay-200 flex flex-col gap-3">
            <h3 className="text-xs font-mono tracking-widest uppercase mb-2" style={{ color:'var(--text-tertiary)' }}>
              Payment Flow
            </h3>
            {FLOW.map((s, i) => (
              <div key={s.t}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all hover:shadow-card ${
                  i === FLOW.length-1 ? 'border-green-200' : ''
                }`}
                style={{
                  background: i===FLOW.length-1 ? '#F0FDF4' : 'var(--bg-white)',
                  borderColor: i===FLOW.length-1 ? '#BBF7D0' : 'var(--border)',
                }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background:'var(--surface)', border:'1px solid var(--border)' }}>
                  {s.icon}
                </div>
                <div>
                  <p className={`text-sm font-semibold ${i===FLOW.length-1 ? 'text-green-700' : ''}`}
                    style={i!==FLOW.length-1 ? { color:'var(--text-primary)' } : {}}>
                    {s.t}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color:'var(--text-secondary)' }}>{s.d}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
