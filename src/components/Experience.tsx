import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimateIn from './AnimateIn'

const experiences = [
  {
    role: 'Full-Stack Engineer',
    focus: 'Distributed Systems · Voice AI · Real-Time Infrastructure',
    company: 'Oriserve',
    period: 'Oct 2025 – Present',
    highlights: [
      'Engineered a three-service distributed dialer: BullMQ/Redis pulse orchestrator with distributed locking and CPS-throttled batching, load-balanced Asterisk PBX cluster for call origination (−50% failures), and a WebSocket media service for real-time bidirectional audio streaming to AI voice agents.',
      'Architected the full operator dashboard (React/Vite, TypeScript, Node.js, MongoDB, Redis) — workspace multi-tenancy, RBAC, real-time call analytics, and a live AI voicebot demo — cutting client onboarding time by 70% across 4L+ daily calls.',
      'Integrated voice infrastructure for enterprise clients (Tata Communications, Airtel, Bajaj Electricals, HDB Finance, Credgenics, Aditya Birla Capital) — inbound routing, outbound AI dialer campaigns, and a browser-based CCaaS SDK using JsSIP and WebRTC — 99.2% call delivery uptime.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Redis', 'BullMQ', 'Asterisk', 'WebRTC', 'Docker'],
  },
  {
    role: 'Full Stack AI Developer',
    focus: 'Agentic AI · Backend Systems',
    company: 'Finanshels',
    period: 'Mar 2025 – Oct 2025',
    highlights: [
      'Architected end-to-end Agentic AI systems (AI Bookkeeper, AI-PMS) using NestJS, LangChain, FastAPI, and OpenRouter — reducing financial processing timelines by ~75%.',
      'Built an agentic pipeline for automated bank statement extraction and financial categorization from PDFs and spreadsheets — cutting reconciliation time by ~60%.',
      'Automated multi-day operational workflows using Zapier, n8n, and Zoho — execution down from days to minutes.',
    ],
    tech: ['NestJS', 'NextJS', 'LangChain', 'FastAPI', 'OpenRouter', 'PostgreSQL'],
  },
  {
    role: 'SDE Intern – VoiceBot',
    focus: 'Telephony · Golang · Infrastructure',
    company: 'Yellow.ai',
    period: 'Jul 2024 – Jan 2025',
    highlights: [
      'Optimized AI voice bot systems (Asterisk, Golang, Kamailio, Docker) — +30% throughput via cloud-native refactoring and SIP stack tuning.',
      'Built a custom SSML-to-text parser for systematic TTS benchmarking across enterprise deployments.',
    ],
    tech: ['Asterisk', 'Golang', 'Kamailio', 'Docker', 'SIP'],
  },
  {
    role: 'AI/ML Intern',
    focus: 'GenAI · OCR · ML',
    company: 'Fitelo',
    period: 'Mar 2024 – May 2024',
    highlights: [
      'Built GenAI, OCR, and audio transcription pipelines — food label scanner and ML-based lead conversion predictor.',
    ],
    tech: ['Python', 'OpenAI', 'OCR', 'ML'],
  },
  {
    role: 'Software Engineer Intern',
    focus: 'Frontend',
    company: 'Qapita',
    period: 'Aug 2022 – Sep 2022',
    highlights: [
      'Built a responsive, API-integrated frontend for an equity management SaaS using Webflow, JavaScript, HTML, and CSS.',
    ],
    tech: ['Webflow', 'JavaScript', 'HTML', 'CSS'],
  },
]

function ExperienceCard({ exp, index }: { exp: typeof experiences[0], index: number }) {
  const [open, setOpen] = useState(index === 0)

  return (
    <AnimateIn delay={index * 0.07}>
      <div className={`border rounded-2xl overflow-hidden transition-colors duration-200 ${open ? 'border-[#2a2a2a] bg-[#111]' : 'border-[#1a1a1a] bg-[#0d0d0d] hover:border-[#242424]'}`}>
        {/* Header — always visible, click to toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-white font-medium text-sm">{exp.role}</span>
              <span className="text-[#333] text-xs hidden sm:inline">·</span>
              <span className="text-[#555] text-xs">{exp.focus}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-accent text-xs font-medium">{exp.company}</span>
              <span className="text-[#333] text-xs">·</span>
              <span className="text-[#444] text-xs">{exp.period}</span>
            </div>
          </div>
          <div className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 ${open ? 'border-[#444] rotate-45' : 'border-[#2a2a2a]'}`}>
            <svg className="w-3 h-3 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16M4 12h16" />
            </svg>
          </div>
        </button>

        {/* Expandable body */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 border-t border-[#1a1a1a]">
                <ul className="space-y-2.5 mt-5 mb-5">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex gap-3 text-sm text-[#777] leading-relaxed">
                      <span className="text-accent mt-1 flex-shrink-0 text-xs">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map(t => (
                    <span key={t} className="text-xs px-2.5 py-1 bg-[#161616] border border-[#222] text-[#555] rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimateIn>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-28 border-t border-[#1a1a1a]">
      <AnimateIn>
        <p className="text-xs text-[#555] tracking-widest uppercase mb-10">Experience</p>
      </AnimateIn>
      <div className="space-y-3">
        {experiences.map((exp, i) => (
          <ExperienceCard key={i} exp={exp} index={i} />
        ))}
      </div>
    </section>
  )
}
