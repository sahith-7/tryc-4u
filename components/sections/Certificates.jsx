'use client'
/**
 * CERTIFICATES SECTION
 * ──────────────────────────────────────────────────────
 * TO ADD A CERTIFICATE: copy one object in CERTS and fill:
 *   name    — certificate title
 *   issuer  — who issued it
 *   year    — year (string)
 *   img     — image from /public/certs/ folder
 *   verify  — verification URL if available
 * ──────────────────────────────────────────────────────
 */
import { useEffect, useRef, useState } from 'react'
import { Download, ExternalLink, X, ZoomIn } from 'lucide-react'

const CERTS = [
  {
    name:   'State Level Hackathon — Team Lead',
    issuer: "Tula's Institute, Dehradun · Uttarakhand Govt.",
    year:   '2025',
    img:    '/certs/hackathon.jpg',
    verify: '#',
    note:   'HEXAMINDS team · AI & Coding Hackathon · Rajat Jayanti Festival',
  },
  {
    name:   '2nd International Conference ICAISF-2025',
    issuer: 'Uttaranchal University, Dehradun',
    year:   '2025',
    img:    '/certs/icaisf.jpg',
    verify: '#',
    note:   'AI for a Sustainable Future · Scopus, Clarivate, Springer Nature indexed',
  },
  {
    name:   'Python Basic to Advance & Intro to AI',
    issuer: 'Google Cloud & Simplilearn SkillUp',
    year:   '2025',
    img:    '/certs/google-cloud.jpg',
    verify: '#',
    note:   'Certification Code: 911215 · July 28, 2025',
  },
]

// Full-screen image viewer
function CertModal({ cert, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.9)' }} onClick={onClose}>
      <div className="relative max-w-3xl w-full" onClick={e => e.stopPropagation()}>
        <button onClick={onClose}
          className="absolute -top-10 right-0 text-white/70 hover:text-white flex items-center gap-1 text-sm">
          <X size={16} /> Close
        </button>
        <img src={cert.img} alt={cert.name} className="w-full rounded-xl shadow-2xl" />
        <div className="mt-3 flex gap-3">
          <a href={cert.img} download={`${cert.name}.jpg`}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600 transition-colors">
            <Download size={14} /> Download Certificate
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Certificates() {
  const ref = useRef(null)
  const [viewing, setViewing] = useState(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="certificates" ref={ref} className="py-24 section-bg-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <div className="animate-in mb-12">
          <span className="section-label">Credentials</span>
          <h2 className="section-title">Certificates & Achievements</h2>
          <div className="divider" />
          <p className="section-sub">Click any certificate to view full size and download.</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {CERTS.map((cert, i) => (
            <div key={cert.name}
              className="animate-in card group overflow-hidden flex flex-col cursor-pointer"
              style={{ transitionDelay: `${i * 80}ms` }}
              onClick={() => setViewing(cert)}>

              {/* Certificate image preview */}
              <div className="relative h-52 overflow-hidden" style={{ background: 'var(--surface)' }}>
                <img src={cert.img} alt={cert.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                {/* Zoom overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'rgba(0,0,0,0.4)' }}>
                  <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                    <ZoomIn size={18} className="text-grey-800" />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col gap-3 flex-1">
                <div>
                  <h3 className="font-heading font-semibold text-sm mb-0.5"
                    style={{ color: 'var(--text-primary)' }}>{cert.name}</h3>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{cert.issuer}</p>
                  <p className="text-2xs mt-1 font-mono" style={{ color: 'var(--text-tertiary)' }}>{cert.note}</p>
                </div>

                <div className="flex gap-2 mt-auto">
                  <button
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg border transition-all hover:border-orange-300 hover:text-orange-500"
                    style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
                    onClick={e => { e.stopPropagation(); setViewing(cert) }}>
                    <ZoomIn size={11} /> View
                  </button>
                  <a href={cert.img} download={`${cert.name}.jpg`}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg border transition-all hover:border-orange-300 hover:text-orange-500"
                    style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
                    onClick={e => e.stopPropagation()}>
                    <Download size={11} /> Download
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Resume download CTA */}
        <div className="animate-in mt-10 p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <div>
            <p className="font-heading font-semibold" style={{ color: 'var(--text-primary)' }}>
              Want my full resume?
            </p>
            <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              Download the PDF with all projects, skills, certifications and academic details.
            </p>
          </div>
          <a href="/resume.pdf" download="Sahith_Kali_Resume.pdf"
            className="btn-primary flex-shrink-0">
            <Download size={15} /> Download Resume
          </a>
        </div>

      </div>

      {viewing && <CertModal cert={viewing} onClose={() => setViewing(null)} />}
    </section>
  )
}
