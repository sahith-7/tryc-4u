'use client'
/**
 * FOOTER
 * TO UPDATE LINKS: edit MAIN_NAV and SERVICES_NAV arrays
 * TO UPDATE CONTACT: edit the contact div at the bottom
 */
import Link from 'next/link'

const MAIN_NAV = [
  { label: 'Home',       href: '/' },
  { label: 'Workshops',  href: '/workshops' },
  { label: 'Projects',   href: '/projects' },
  { label: 'Videos',     href: '/videos' },
  { label: 'Contact',    href: '/#contact' },
]

const SERVICES_NAV = [
  { label: 'Freelance Websites',  href: '/freelance' },
  { label: 'Student Guidance',    href: '/guidance' },
  { label: 'AI Integration',      href: '/ai' },
  { label: 'AI Advertisements',   href: '/ai#ai-ads' },
  { label: 'Book a Workshop',     href: '/workshops#booking' },
]

const SOCIALS = [
  { label: 'GH', full: 'GitHub',    href: 'https://github.com/sahith-7' },
  { label: 'LI', full: 'LinkedIn',  href: 'https://www.linkedin.com/in/sahith-kali-85a5b7354' },
  { label: 'IN', full: 'Instagram', href: 'https://www.instagram.com/tryc_4u/' },
  { label: 'YT', full: 'YouTube',   href: 'https://www.youtube.com/@TRY-C-4u' },
  { label: 'WA', full: 'WhatsApp',  href: 'https://wa.me/918919439355' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#0A0A0A', borderTop: '1px solid #1C1C1C' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14">
        <div className="grid md:grid-cols-4 gap-10 pb-10"
          style={{ borderBottom: '1px solid #1C1C1C' }}>

          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white font-bold text-sm">T</span>
              <span className="font-heading font-bold text-white text-lg tracking-tight">
                TRY<span className="text-orange-500">-C</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: '#525252' }}>
              AI workshops · Freelance websites · AI integration · Student guidance
            </p>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map(s => (
                <a key={s.full} href={s.href} target="_blank" rel="noreferrer" title={s.full}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs
                             transition-all duration-200 hover:bg-orange-500 hover:text-white"
                  style={{ background: '#1C1C1C', color: '#525252' }}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="text-white text-xs font-mono tracking-widest uppercase mb-4">Navigate</h4>
            <ul className="flex flex-col gap-2.5">
              {MAIN_NAV.map(l => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="text-sm transition-colors duration-200 hover:text-orange-400"
                    style={{ color: '#525252' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-xs font-mono tracking-widest uppercase mb-4">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {SERVICES_NAV.map(l => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="text-sm transition-colors duration-200 hover:text-orange-400"
                    style={{ color: '#525252' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs font-mono tracking-widest uppercase mb-4">Contact</h4>
            <div className="flex flex-col gap-2 text-sm mb-5" style={{ color: '#525252' }}>
              <span>sahithkali@gmail.com</span>
              <span>+91 89194 39355</span>
              <span>Uttarakhand, India</span>
            </div>
            <Link href="/#enquiry"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-orange-500 text-white
                         text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors">
              Quick Enquiry →
            </Link>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3"
          style={{ color: '#404040', fontSize: '0.75rem' }}>
          <span>© {new Date().getFullYear()} TRY-C · Sahith Kali · All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/workshops"  className="hover:text-orange-500 transition-colors">Workshops</Link>
            <Link href="/freelance"  className="hover:text-orange-500 transition-colors">Freelance</Link>
            <Link href="/ai"         className="hover:text-orange-500 transition-colors">AI Services</Link>
            <Link href="/videos"     className="hover:text-orange-500 transition-colors">Videos</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
