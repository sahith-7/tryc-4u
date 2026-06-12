'use client'
/**
 * VIDEO GALLERY
 * ═══════════════════════════════════════════════════════
 *  HOW TO ADD VIDEOS — read this before editing:
 *
 *  There are TWO ways to add a video:
 *
 *  WAY 1 — YouTube video (recommended for large files):
 *    1. Upload to YouTube (unlisted is fine)
 *    2. Copy the ID from the URL:
 *       youtube.com/watch?v=dQw4w9WgXcQ  →  ID = dQw4w9WgXcQ
 *    3. Set:  type: 'youtube',  ytId: 'YOUR_ID_HERE'
 *
 *  WAY 2 — MP4 file stored locally:
 *    1. Put the .mp4 file in:  frontend/public/videos/
 *    2. Set:  type: 'mp4',  src: '/videos/your-file.mp4'
 *
 *  Example objects shown below — replace with your real data.
 * ═══════════════════════════════════════════════════════
 */
import { useEffect, useRef, useState } from 'react'
import { Play, Calendar, Users, X, ExternalLink } from 'lucide-react'

// ── ADD / EDIT YOUR VIDEOS HERE ──────────────────────────────────────
// ══════════════════════════════════════════════════════════
//  ADD YOUR VIDEOS HERE
//  type: 'youtube' → set ytId to YouTube video ID
//  type: 'mp4'     → put file in public/videos/, set src
// ══════════════════════════════════════════════════════════
const VIDEOS = [
  {
    id:       1,
    type:     'mp4',
    src:      '/videos/icaisf.mp4',
    title:    'ICAISF 2025 — AI Research Presentation',
    college:  'Uttaranchal University, Dehradun',
    date:     'Nov 2025',
    students: 200,
    category: 'AI',
    duration: '—',
  },
  {
    id:       2,
    type:     'mp4',
    src:      '/videos/salt.mp4',
    title:    'Workshop Session — AI & Technology',
    college:  'Dehradun, Uttarakhand',
    date:     '2025',
    students: 80,
    category: 'AI',
    duration: '—',
  },
  // ── Paste your YouTube video IDs below ──
  // { id:3, type:'youtube', ytId:'YOUR_ID', title:'...', college:'...', date:'...', students:0, category:'AI', duration:'...' },
]
// ─────────────────────────────────────────────────────────────────────

const CATS = ['All', 'AI', 'ML', 'Web Dev', 'Deployment', 'Career']

const CAT_COLORS = {
  AI:         'bg-orange-50 text-orange-600 border-orange-100',
  ML:         'bg-blue-50 text-blue-600 border-blue-100',
  'Web Dev':  'bg-green-50 text-green-700 border-green-100',
  Deployment: 'bg-purple-50 text-purple-600 border-purple-100',
  Career:     'bg-grey-100 text-grey-600 border-grey-200',
}

// ── Video modal — handles both MP4 and YouTube ────────────────────
function VideoModal({ video, onClose }) {
  if (!video) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.92)' }} onClick={onClose}>
      <div className="w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
        style={{ background: 'var(--bg-white)' }}>

        {/* Player */}
        {video.type === 'youtube' ? (
          <div className="relative" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${video.ytId}?autoplay=1&rel=0`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <video
            className="w-full"
            controls
            autoPlay
            style={{ maxHeight: '70vh', background: '#000' }}
          >
            <source src={video.src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}

        {/* Info bar */}
        <div className="p-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-heading font-bold text-sm mb-1"
              style={{ color: 'var(--text-primary)' }}>{video.title}</h3>
            <div className="flex flex-wrap gap-3 text-xs" style={{ color: 'var(--text-tertiary)' }}>
              <span>{video.college}</span>
              <span>·</span><span>{video.date}</span>
              <span>·</span><span>{video.students} students</span>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            {video.type === 'youtube' && (
              <a href={`https://youtube.com/watch?v=${video.ytId}`}
                target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-xs border px-3 py-1.5 rounded-lg
                           transition-all hover:border-orange-300 hover:text-orange-500"
                style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                <ExternalLink size={11} /> YouTube
              </a>
            )}
            {video.type === 'mp4' && (
              <a href={video.src} download
                className="flex items-center gap-1.5 text-xs border px-3 py-1.5 rounded-lg
                           transition-all hover:border-orange-300 hover:text-orange-500"
                style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                ↓ Download
              </a>
            )}
            <button onClick={onClose}
              className="flex items-center gap-1.5 text-xs border px-3 py-1.5 rounded-lg
                         transition-all hover:border-red-300 hover:text-red-500"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
              <X size={11} /> Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Single video card ─────────────────────────────────────────────
function VideoCard({ v, onPlay }) {
  const thumb = v.type === 'youtube'
    ? `https://img.youtube.com/vi/${v.ytId}/hqdefault.jpg`
    : null

  return (
    <div className="card overflow-hidden group cursor-pointer flex flex-col"
      onClick={() => onPlay(v)}>

      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden flex items-center justify-center"
        style={{ background: 'var(--surface)' }}>

        {thumb ? (
          <img src={thumb} alt={v.title}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300" />
        ) : (
          /* MP4 preview — gradient with title */
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
            style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)' }}>
            <span className="text-2xs font-mono font-bold text-orange-400 mb-2 tracking-wider">MP4 · LOCAL VIDEO</span>
            <span className="text-sm font-semibold text-white opacity-80 line-clamp-2">{v.title}</span>
          </div>
        )}

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center
                          shadow-orange group-hover:scale-110 transition-transform duration-300">
            <Play size={20} className="text-white ml-1" fill="white" />
          </div>
        </div>

        {/* Type badge */}
        <div className="absolute top-2 right-2">
          <span className="text-2xs font-bold px-2 py-0.5 rounded-full font-mono"
            style={{ background: 'rgba(0,0,0,0.65)', color: v.type === 'youtube' ? '#f87171' : '#34d399' }}>
            {v.type === 'youtube' ? '▶ YT' : '▶ MP4'}
          </span>
        </div>

        {/* Category */}
        <div className="absolute top-2 left-2">
          <span className={`text-2xs font-semibold px-2 py-0.5 rounded-full border font-mono ${CAT_COLORS[v.category]}`}>
            {v.category}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-heading font-semibold text-sm leading-snug line-clamp-2"
          style={{ color: 'var(--text-primary)' }}>{v.title}</h3>
        <p className="text-xs font-medium text-orange-500">{v.college}</p>
        <div className="flex gap-3 mt-auto pt-2" style={{ borderTop: '1px solid var(--border)' }}>
          <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-tertiary)' }}>
            <Calendar size={10} /> {v.date}
          </span>
          <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-tertiary)' }}>
            <Users size={10} /> {v.students} students
          </span>
        </div>
      </div>
    </div>
  )
}

// ── Main section ──────────────────────────────────────────────────
export default function VideoGallery() {
  const ref = useRef(null)
  const [filter,  setFilter]  = useState('All')
  const [playing, setPlaying] = useState(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.06 }
    )
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [filter])

  const shown = filter === 'All' ? VIDEOS : VIDEOS.filter(v => v.category === filter)

  return (
    <section ref={ref} className="py-16 section-bg-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        {/* Filters */}
        <div className="animate-in flex flex-wrap gap-2 mb-8 items-center">
          {CATS.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${filter === cat ? 'bg-orange-500 text-white shadow-orange' : ''}`}
              style={filter !== cat ? {
                background: 'var(--bg-white)', border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
              } : {}}>
              {cat}
            </button>
          ))}
          <span className="ml-auto text-xs font-mono" style={{ color: 'var(--text-tertiary)' }}>
            {shown.length} video{shown.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Grid */}
        {shown.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {shown.map((v, i) => (
              <div key={v.id} className="animate-in" style={{ transitionDelay: `${i * 60}ms` }}>
                <VideoCard v={v} onPlay={setPlaying} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16" style={{ color: 'var(--text-tertiary)' }}>
            <p className="text-sm">No videos in this category yet.</p>
          </div>
        )}



      </div>
      {/* YouTube Channel CTA */}
      <div className="mt-10 p-5 rounded-2xl bg-orange-500 text-white flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="font-heading font-bold text-lg mb-1">Watch More on YouTube</div>
          <div className="text-sm opacity-80">Subscribe to the TRY-C channel for workshop recordings, AI tutorials and project demos.</div>
        </div>
        <a href="https://www.youtube.com/@TRY-C-4u" target="_blank" rel="noreferrer"
          className="bg-white text-orange-500 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors flex-shrink-0 whitespace-nowrap">
          ▶ Visit YouTube Channel →
        </a>
      </div>

      {playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}
    </section>
  )
}
