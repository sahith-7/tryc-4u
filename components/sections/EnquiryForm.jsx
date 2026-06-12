'use client'
/**
 * UNIVERSAL ENQUIRY FORM
 * ──────────────────────
 * Works for ANY service — workshop, freelance, AI, ads, guidance.
 * On submit → opens WhatsApp with all details pre-filled.
 *
 * EASY EDITS:
 *   Line 14 → YOUR_WA    : your WhatsApp number
 *   Line 17 → SERVICES   : add/remove service options
 */

import { useState } from 'react'
import { Send, X, Download, CheckCircle2 } from 'lucide-react'

// ── Your WhatsApp number ─────────────────────────────────
const YOUR_WA = '918919439355'

// ── Service options grouped by category ─────────────────
const SERVICES = [
  { group: 'College Workshops',
    items: ['AI Workshop','ML Workshop','Web Dev Workshop','Career Guidance Workshop','Deployment Workshop'] },
  { group: 'Freelance Website',
    items: ['Gym / Fitness','Restaurant / Café','Coaching Centre','Consultancy / Business','Clinic / Hospital','Real Estate','Salon / Spa','NGO / Trust','Other Business'] },
  { group: 'AI Services',
    items: ['AI Chatbot for my website','AI Smart Search','AI Analytics / Predictions','AI Recommendation Engine','AI Content Generator','Other AI Integration'] },
  { group: 'AI Advertisement',
    items: ['Banner Ad (₹999/mo)','Business Card Ad (₹1,999/mo)','Video Spotlight (₹2,999/mo)'] },
  { group: 'Student Guidance',
    items: ['Hackathon Support','Resume Building','Career Roadmap','AI Tools Learning','Final Year Project','GitHub Portfolio','Mock Interview'] },
]

const BUDGETS   = ['Under ₹5,000','₹5,000–₹15,000','₹15,000–₹30,000','₹30,000–₹60,000','₹60,000+','Not decided']
const TIMELINES = ['ASAP','Within 1 week','1–2 weeks','1 month','Flexible']

// ── Helpers ──────────────────────────────────────────────
const makeId  = () => `TRC-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${Math.random().toString(36).slice(2,6).toUpperCase()}`
const todayStr = () => new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'})

function buildMsg(f, id) {
  return encodeURIComponent([
    '🔔 *New Enquiry — TRY-C*',
    '━━━━━━━━━━━━━━━━━',
    `👤 *Name:* ${f.name}`,
    `📱 *Phone:* ${f.phone}`,
    `📧 *Email:* ${f.email}`,
    `📍 *City:* ${f.city}`,
    `🏢 *Organisation:* ${f.org || '—'}`,
    `🎯 *Service:* ${f.service}`,
    `💰 *Budget:* ${f.budget}`,
    `📅 *Timeline:* ${f.timeline}`,
    `📝 *Details:*\n${f.details}`,
    '━━━━━━━━━━━━━━━━━',
    `🆔 ${id}  ·  ${todayStr()}`,
  ].join('\n'))
}

// ── Shared input style (CSS vars → dark mode works) ──────
const IS = { width:'100%', padding:'0.7rem 1rem', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'8px', color:'var(--text-primary)', fontSize:'0.875rem', outline:'none', fontFamily:'inherit', transition:'border-color 0.2s' }
const LS = { display:'block', fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--text-tertiary)', marginBottom:'5px', fontFamily:'monospace' }
const ES = { fontSize:'0.7rem', color:'#EF4444', marginTop:'3px' }

// ── Confirmation slip ────────────────────────────────────
function Slip({ f, id, onClose }) {
  return (
    <>
      <style>{`@media print{body>*:not(#tryc-slip){display:none!important}#tryc-slip{display:block!important;background:white;padding:2rem}.no-print{display:none!important}}`}</style>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print"
        style={{ background:'rgba(0,0,0,0.75)' }}>
        <div className="w-full max-w-md rounded-2xl overflow-hidden"
          style={{ background:'var(--bg-white)', border:'1px solid var(--border)' }}>
          <div className="bg-orange-500 px-5 py-3 flex justify-between items-center">
            <div>
              <p className="text-white font-bold text-sm">Enquiry Sent!</p>
              <p className="text-orange-100 text-xs">WhatsApp opened — just tap Send</p>
            </div>
            <button onClick={onClose} className="text-white/80 hover:text-white"><X size={18}/></button>
          </div>
          <div className="p-5">
            <div id="tryc-slip" className="rounded-xl border-2 border-dashed p-4"
              style={{ borderColor:'var(--border-md)', background:'var(--surface)' }}>
              <div className="flex justify-between pb-3 mb-3" style={{ borderBottom:'1px solid var(--border)' }}>
                <span className="font-bold text-sm" style={{ color:'var(--text-primary)' }}>
                  TRY<span className="text-orange-500">-C</span> · Enquiry Receipt
                </span>
                <span className="text-xs font-mono font-bold text-orange-500">{id}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 mb-3">
                {[['Name',f.name],['Phone',f.phone],['Email',f.email],['City',f.city],['Organisation',f.org||'—'],['Service',f.service],['Budget',f.budget],['Timeline',f.timeline]].map(([k,v])=>(
                  <div key={k}>
                    <p style={{ fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-tertiary)', marginBottom:'1px' }}>{k}</p>
                    <p style={{ fontSize:'0.78rem', color:'var(--text-primary)' }}>{v}</p>
                  </div>
                ))}
              </div>
              <p style={{ fontSize:'0.62rem', fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-tertiary)', marginBottom:'4px' }}>Details</p>
              <p style={{ fontSize:'0.78rem', lineHeight:1.55, padding:'8px 10px', borderRadius:'6px', background:'var(--bg-white)', border:'1px solid var(--border)', color:'var(--text-primary)' }}>{f.details}</p>
              <p style={{ fontSize:'0.65rem', textAlign:'center', marginTop:'12px', color:'var(--text-tertiary)' }}>
                Reply within 24 hrs · sahithkali@gmail.com · tryc.in
              </p>
            </div>
            <div className="flex gap-3 mt-4 no-print">
              <button onClick={()=>window.print()} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:border-orange-300 hover:text-orange-500"
                style={{ border:'1px solid var(--border)', color:'var(--text-secondary)', background:'var(--surface)' }}>
                <Download size={14}/> Save PDF
              </button>
              <button onClick={onClose} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600">
                <CheckCircle2 size={14}/> Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ── MAIN COMPONENT ───────────────────────────────────────
export default function EnquiryForm({ title = "Quick Enquiry", subtitle = "Fill your details — I'll reply on WhatsApp within a few hours." }) {
  const [f, setF]           = useState({ name:'',phone:'',email:'',city:'',org:'',service:'',budget:'',timeline:'',details:'' })
  const [errs, setErrs]     = useState({})
  const [loading, setLoad]  = useState(false)
  const [slip, setSlip]     = useState(null)

  const set = (k,v) => { setF(p=>({...p,[k]:v})); if(errs[k]) setErrs(p=>({...p,[k]:''})) }

  const validate = () => {
    const e = {}
    if (!f.name.trim())   e.name    = 'Required'
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\s/g,''))) e.phone = 'Valid 10-digit number'
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(f.email))           e.email = 'Valid email required'
    if (!f.city.trim())   e.city    = 'Required'
    if (!f.service)       e.service = 'Select a service'
    if (!f.budget)        e.budget  = 'Select budget'
    if (!f.timeline)      e.timeline= 'Select timeline'
    if (f.details.length < 15) e.details = 'Please write at least 15 characters'
    return e
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrs(errs); return }
    setLoad(true)
    const id = makeId()
    window.open(`https://wa.me/${YOUR_WA}?text=${buildMsg(f, id)}`, '_blank')
    setTimeout(() => { setLoad(false); setSlip(id) }, 500)
  }

  // Input/select factory
  const inp = (key, type, ph) => (
    <input type={type} placeholder={ph} value={f[key]} onChange={e=>set(key,e.target.value)}
      style={{ ...IS, borderColor: errs[key] ? '#EF4444' : 'var(--border)' }}
      onFocus={e=>e.target.style.borderColor='#F47B20'}
      onBlur={e=>e.target.style.borderColor=errs[key]?'#EF4444':'var(--border)'} />
  )

  const sel = (key, opts, ph, grouped=false) => (
    <select value={f[key]} onChange={e=>set(key,e.target.value)}
      style={{ ...IS, borderColor: errs[key]?'#EF4444':'var(--border)', appearance:'none', cursor:'pointer',
               color: f[key] ? 'var(--text-primary)' : 'var(--text-tertiary)' }}
      onFocus={e=>e.target.style.borderColor='#F47B20'}
      onBlur={e=>e.target.style.borderColor=errs[key]?'#EF4444':'var(--border)'}>
      <option value="">{ph}</option>
      {grouped
        ? opts.map(g=><optgroup key={g.group} label={`── ${g.group} ──`}>{g.items.map(i=><option key={i} value={i}>{i}</option>)}</optgroup>)
        : opts.map(o=><option key={o} value={o}>{o}</option>)
      }
    </select>
  )

  return (
    <section id="enquiry" className="py-20" style={{ background:'var(--bg-white)' }}>
      <div className="max-w-2xl mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="text-center mb-10">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">{title}</h2>
          <div className="divider mx-auto"/>
          <p className="section-sub mx-auto text-center">{subtitle}</p>
          {/* Steps */}
          <div className="flex flex-wrap justify-center gap-2 mt-5">
            {['Fill form','WhatsApp opens','Tap Send','Reply in 2–4 hrs'].map((s,i)=>(
              <div key={s} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs"
                style={{ borderColor:'var(--border)', background:'var(--surface)', color:'var(--text-secondary)' }}>
                <span className="w-4 h-4 rounded-full bg-orange-500 text-white text-2xs font-bold flex items-center justify-center flex-shrink-0">{i+1}</span>
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="card p-6 md:p-8">
          <form onSubmit={submit} noValidate>

            {/* Row 1 */}
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label style={LS}>Full Name *</label>
                {inp('name','text','Your full name')}
                {errs.name && <p style={ES}>{errs.name}</p>}
              </div>
              <div>
                <label style={LS}>Mobile Number *</label>
                {inp('phone','tel','10-digit number')}
                {errs.phone && <p style={ES}>{errs.phone}</p>}
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label style={LS}>Email *</label>
                {inp('email','email','your@email.com')}
                {errs.email && <p style={ES}>{errs.email}</p>}
              </div>
              <div>
                <label style={LS}>City *</label>
                {inp('city','text','e.g. Dehradun')}
                {errs.city && <p style={ES}>{errs.city}</p>}
              </div>
            </div>

            {/* Organisation — optional, plain input */}
            <div className="mb-4">
              <label style={LS}>College / Business (optional)</label>
              <input type="text" placeholder="e.g. ABC College or XYZ Gym"
                value={f.org} onChange={e=>set('org',e.target.value)}
                style={IS}
                onFocus={e=>e.target.style.borderColor='#F47B20'}
                onBlur={e=>e.target.style.borderColor='var(--border)'} />
            </div>

            {/* Service */}
            <div className="mb-4">
              <label style={LS}>Service Required *</label>
              {sel('service', SERVICES, 'Select a service...', true)}
              {errs.service && <p style={ES}>{errs.service}</p>}
            </div>

            {/* Budget + Timeline */}
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label style={LS}>Budget *</label>
                {sel('budget', BUDGETS, 'Select budget...')}
                {errs.budget && <p style={ES}>{errs.budget}</p>}
              </div>
              <div>
                <label style={LS}>Timeline *</label>
                {sel('timeline', TIMELINES, 'Select timeline...')}
                {errs.timeline && <p style={ES}>{errs.timeline}</p>}
              </div>
            </div>

            {/* Details */}
            <div className="mb-6">
              <label style={LS}>Your Requirements *</label>
              <textarea rows={4} placeholder="Describe what you need. More detail = faster reply. E.g. 'I need a gym website with membership plans, class schedule, and WhatsApp button...'"
                value={f.details} onChange={e=>set('details',e.target.value)}
                style={{ ...IS, resize:'none', borderColor: errs.details?'#EF4444':'var(--border)' }}
                onFocus={e=>e.target.style.borderColor='#F47B20'}
                onBlur={e=>e.target.style.borderColor=errs.details?'#EF4444':'var(--border)'} />
              <div className="flex justify-between mt-1">
                {errs.details ? <p style={ES}>{errs.details}</p> : <span/>}
                <p style={{ fontSize:'0.68rem', fontFamily:'monospace', color: f.details.length<15?'#EF4444':'var(--text-tertiary)' }}>{f.details.length}</p>
              </div>
            </div>

            {/* Info */}
            <div className="flex gap-3 p-3.5 rounded-xl mb-5" style={{ background:'#FEF3EA', border:'1px solid #FDE0C5' }}>
              <Send size={14} className="text-orange-500 mt-0.5 flex-shrink-0"/>
              <p className="text-xs text-orange-700">Submit opens WhatsApp with everything pre-typed. Just tap <strong>Send</strong> — you'll also get a printable confirmation slip.</p>
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-base bg-orange-500 text-white hover:bg-orange-600 transition-colors disabled:opacity-60"
              style={{ boxShadow:'0 4px 20px rgba(244,123,32,0.3)' }}>
              {loading
                ? <><svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="32" strokeDashoffset="12"/></svg>Opening WhatsApp...</>
                : <><Send size={16}/> Send via WhatsApp</>}
            </button>
          </form>
        </div>
      </div>
      {slip && <Slip f={f} id={slip} onClose={()=>setSlip(null)}/>}
    </section>
  )
}
