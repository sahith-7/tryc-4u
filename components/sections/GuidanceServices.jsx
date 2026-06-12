'use client'
import { useEffect, useRef } from 'react'
import { Trophy, FileText, Bot, Rocket, Github, Map, Lightbulb, Code2 } from 'lucide-react'

const SERVICES = [
  {
    icon: Trophy, color: 'bg-yellow-50 text-yellow-600 border-yellow-100',
    title: 'Hackathon Guidance', price: '₹499 / session',
    desc: 'Full support from team formation to demo day.',
    includes: ['Problem statement analysis','Tech stack selection','Project scoping in 30 mins','Rapid prototype strategy','Presentation deck review','Demo pitch coaching'],
    tag: 'Most Requested',
  },
  {
    icon: FileText, color: 'bg-blue-50 text-blue-500 border-blue-100',
    title: 'Resume Building', price: '₹399 / resume',
    desc: 'ATS-optimised, recruiter-approved resume.',
    includes: ['ATS keyword optimisation','1-page format (industry standard)','Projects & skills section','Action verb rewrites','LinkedIn profile alignment','2 revision rounds'],
    tag: null,
  },
  {
    icon: Bot, color: 'bg-purple-50 text-purple-500 border-purple-100',
    title: 'Personal AI Guidance', price: '₹599 / month',
    desc: 'Learn to use AI tools to 10x your productivity.',
    includes: ['ChatGPT / Claude for studying','AI tools for coding (Copilot)','Prompt engineering basics','AI for resume & cover letters','Automate college tasks','Weekly 1:1 session (45 mins)'],
    tag: 'New',
  },
  {
    icon: Rocket, color: 'bg-orange-50 text-orange-500 border-orange-100',
    title: 'Final Year Project Support', price: '₹1,499 / project',
    desc: 'Complete support from title to viva.',
    includes: ['Title & topic selection','Abstract & synopsis writing','Full code development','Report & documentation','PPT preparation','Viva Q&A practice'],
    tag: null,
  },
  {
    icon: Github, color: 'bg-grey-100 text-grey-700 border-grey-200',
    title: 'GitHub Portfolio Setup', price: '₹299 one-time',
    desc: 'A GitHub profile that makes HRs stop scrolling.',
    includes: ['Profile README design','Pinned repo selection','Project README templates','Contribution graph clean-up','Open source contribution guide','Portfolio site link'],
    tag: null,
  },
  {
    icon: Map, color: 'bg-teal-50 text-teal-600 border-teal-100',
    title: 'Career Roadmapping', price: '₹699 / session',
    desc: '1-hour 1:1 career planning session.',
    includes: ['Tech stack recommendation','Learning roadmap (3/6/12 months)','Internship strategy','Off-campus job hunting','Salary negotiation tips','LinkedIn optimisation'],
    tag: null,
  },
  {
    icon: Lightbulb, color: 'bg-green-50 text-green-600 border-green-100',
    title: 'Project Idea Generation', price: '₹199 / session',
    desc: 'Never run out of project ideas again.',
    includes: ['Domain-based idea brainstorming','Feasibility check','Unique angle identification','Tech stack mapping','Placement-relevant ideas','Ideas that stand out in interviews'],
    tag: null,
  },
  {
    icon: Code2, color: 'bg-indigo-50 text-indigo-500 border-indigo-100',
    title: 'Interview Prep (Tech)', price: '₹799 / mock',
    desc: 'Mock technical interview with feedback.',
    includes: ['DSA concepts review','Project explanation coaching','HR round preparation','Company-specific prep','Live mock interview (45 mins)','Detailed written feedback'],
    tag: null,
  },
]

export default function GuidanceServices() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }), { threshold: 0.06 })
    ref.current?.querySelectorAll('.animate-in').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="guidance-services" ref={ref} className="py-24 section-bg-alt">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="animate-in mb-12">
          <span className="section-label">Services</span>
          <h2 className="section-title">What I Help You With</h2>
          <div className="divider" />
          <p className="section-sub">All sessions are 1:1, on WhatsApp or Google Meet. Practical. No fluff. Result-focused.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map(({ icon: Icon, color, title, price, desc, includes, tag }, i) => (
            <div key={title} className="animate-in card p-5 flex flex-col gap-4 group relative"
              style={{ transitionDelay:`${i*50}ms` }}>
              {tag && (
                <span className="absolute top-3 right-3 text-2xs font-bold px-2 py-0.5 rounded-full bg-orange-500 text-white font-mono">{tag}</span>
              )}
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${color} transition-transform duration-300 group-hover:scale-110`}>
                <Icon size={18} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-sm mb-0.5" style={{ color:'var(--text-primary)' }}>{title}</h3>
                <div className="text-xs font-bold text-orange-500 mb-1">{price}</div>
                <p className="text-xs" style={{ color:'var(--text-tertiary)' }}>{desc}</p>
              </div>
              <ul className="flex flex-col gap-1.5 flex-1">
                {includes.map(f => (
                  <li key={f} className="flex items-start gap-1.5 text-xs" style={{ color:'var(--text-secondary)' }}>
                    <span className="text-orange-400 mt-0.5 flex-shrink-0">→</span>{f}
                  </li>
                ))}
              </ul>
              <a href="https://wa.me/918919439355?text=Hi%20Sahith%21%20I%20am%20interested%20in%20your%20student%20guidance%20services.%20Can%20you%20please%20tell%20me%20more%3F" target="_blank" rel="noreferrer"
                className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors mt-auto">
                Book Now →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
