'use client'

/**
 * WHATSAPP SERVICE QR
 * ───────────────────
 * Shows a scannable QR code. When a client scans it on their phone,
 * WhatsApp opens with a pre-typed message sent to Sahith.
 *
 * USAGE:
 *   <WAServiceQR service="AI Workshop" />
 *   <WAServiceQR service="Gym Website" />
 *   <WAServiceQR service="AI Chatbot Integration" />
 *
 * TO CHANGE YOUR NUMBER: edit YOUR_WA below (line 20)
 */

import { QRCodeCanvas } from 'qrcode.react'
import { MessageCircle, Smartphone } from 'lucide-react'

// ── Your WhatsApp number ─────────────────────────────────────
const YOUR_WA = '918919439355'

// ── Build WhatsApp link with pre-typed message ───────────────
function buildLink(service) {
  const msg = `Hi Sahith! I scanned your QR code on TRY-C.%0A%0AI am interested in: ${encodeURIComponent(service)}%0A%0APlease share the details and pricing.`
  return `https://wa.me/${YOUR_WA}?text=${msg}`
}

// ── Main component ───────────────────────────────────────────
export default function WAServiceQR({
  service = 'TRY-C Services',   // Name shown on the QR card
  size    = 140,                 // QR size in px
  compact = false,               // true = small inline version
}) {
  const link = buildLink(service)

  if (compact) {
    // ── Compact version — small, inline ──────────────────────
    return (
      <div className="flex items-center gap-3 p-3 rounded-xl border"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="bg-white p-1.5 rounded-lg flex-shrink-0">
          <QRCodeCanvas value={link} size={60} bgColor="#ffffff" fgColor="#141414" level="M" />
        </div>
        <div>
          <p className="text-xs font-semibold text-orange-500 mb-0.5">Scan to WhatsApp</p>
          <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
            Opens WhatsApp with your enquiry pre-typed
          </p>
        </div>
      </div>
    )
  }

  // ── Full card version ─────────────────────────────────────
  return (
    <div className="card p-5 flex flex-col items-center gap-4 text-center">

      {/* Icon */}
      <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center">
        <MessageCircle size={20} className="text-white" />
      </div>

      {/* Title */}
      <div>
        <p className="font-heading font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
          Quick WhatsApp
        </p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
          Scan with your phone
        </p>
      </div>

      {/* QR — always white background so it's scannable */}
      <div className="bg-white p-3 rounded-xl shadow-card">
        <QRCodeCanvas
          value={link}
          size={size}
          bgColor="#ffffff"
          fgColor="#141414"
          level="M"
          includeMargin={false}
        />
      </div>

      {/* What happens */}
      <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
        <Smartphone size={12} className="text-green-500" />
        WhatsApp opens with <strong className="text-green-600">{service}</strong> enquiry pre-typed
      </div>

      {/* Also a clickable link for desktop */}
      <a href={link} target="_blank" rel="noreferrer"
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold
                   bg-green-500 text-white hover:bg-green-600 transition-colors">
        <MessageCircle size={14} /> Open WhatsApp Directly
      </a>
    </div>
  )
}
