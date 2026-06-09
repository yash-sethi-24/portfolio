const experiences = [
  {
    role: 'Full-Stack Engineer – Voice AI | Real-Time Systems | Telephony',
    company: 'Oriserve',
    period: 'Oct 2025 – Present',
    desc: 'Enterprise AI-powered voice automation and CCaaS platform for BFSI, telecom, and insurance verticals.',
    highlights: [
      'Architected the entire operator dashboard from scratch using React/Vite, TypeScript, Node.js, MongoDB, and Redis — supporting workspace-based multi-tenancy, RBAC, phone number provisioning, real-time call analytics, and live Agentic AI voicebot demo — reducing client onboarding time by 70% across 4 lakh+ daily calls.',
      'Engineered a distributed dialer across three independent services: BullMQ/Redis queueing, Asterisk PBX call origination, and WebSocket media streaming — reducing outbound call failures by 50%.',
      'Onboarded enterprise clients including Tata Communications, Airtel, Bajaj Electricals, HDB Finance, Credgenics, and Aditya Birla Capital with 99.2% call delivery uptime.',
      'Designed and built a browser-based CCaaS SDK using JsSIP, WebRTC, and SIP-over-WebSocket — eliminating manual server-side configuration and reducing provisioning effort by ~80%.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Redis', 'BullMQ', 'Asterisk', 'WebRTC', 'JsSIP'],
  },
  {
    role: 'Full Stack AI Developer',
    company: 'Finanshels',
    period: 'Mar 2025 – Oct 2025',
    desc: 'AI-driven accounting, tax compliance, and CFO services platform for SMEs.',
    highlights: [
      'Architected end-to-end Agentic AI systems including an AI Bookkeeper and AI-PMS using NestJS, NextJS, LangChain, FastAPI, and OpenRouter APIs — reducing financial processing timelines by ~75%.',
      'Engineered an Agentic AI pipeline for automated bank statement extraction and financial categorization from PDFs and spreadsheets — reducing reconciliation time by ~60%.',
      'Automated multi-day operational workflows using Zapier, n8n, Zoho, Tapfiliate, and Kiflo — reducing execution time from days to minutes.',
    ],
    tech: ['NestJS', 'NextJS', 'LangChain', 'FastAPI', 'OpenRouter', 'PostgreSQL'],
  },
  {
    role: 'SDE Intern – VoiceBot',
    company: 'Yellow.ai',
    period: 'Jul 2024 – Jan 2025',
    desc: 'Leading enterprise conversational AI platform for voice and chatbot automation.',
    highlights: [
      'Developed and optimized AI-driven voice bot systems using Asterisk, Golang, Kamailio, and Docker — improving system throughput by ~30% through cloud-native infrastructure refactoring.',
      'Built a custom SSML-to-text parser for benchmarking and optimizing production TTS services — improving speech output accuracy for enterprise clients.',
    ],
    tech: ['Asterisk', 'Golang', 'Kamailio', 'Docker', 'SIP'],
  },
  {
    role: 'AI/ML Intern',
    company: 'Fitelo',
    period: 'Mar 2024 – May 2024',
    desc: 'AI-powered wellness platform for personalized weight management.',
    highlights: [
      'Built Generative AI, OCR, and audio transcription pipelines — including a food label scanner and an ML-based lead conversion predictor.',
    ],
    tech: ['Python', 'OpenAI', 'OCR', 'ML'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Qapita',
    period: 'Aug 2022 – Sep 2022',
    desc: 'Equity Management Platform.',
    highlights: [
      'Developed a responsive, API-integrated frontend application using Webflow, JavaScript, HTML, and CSS.',
    ],
    tech: ['Webflow', 'JavaScript', 'HTML', 'CSS'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative z-10">
      <div className="section-container">
        <p className="text-[#4f8ef7] text-sm tracking-[0.4em] uppercase mb-4">· work history ·</p>
        <h2 className="font-display text-5xl md:text-6xl tracking-widest text-white mb-16">MY EXPERIENCE</h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#4f8ef7] via-[#7c3aed] to-transparent hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="md:pl-20 relative">
                {/* Dot */}
                <div className="hidden md:block absolute left-6 top-2 w-4 h-4 rounded-full bg-[#4f8ef7] border-2 border-[#040812] shadow-[0_0_12px_rgba(79,142,247,0.8)]" />

                <div className="bg-[#080f1f] border border-[#4f8ef7]/10 rounded-2xl p-8 hover:border-[#4f8ef7]/30 transition-all hover:shadow-[0_0_30px_rgba(79,142,247,0.05)]">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-display text-2xl tracking-wider text-white">{exp.role}</h3>
                      <p className="text-[#4f8ef7] font-semibold mt-1">{exp.company}</p>
                    </div>
                    <span className="text-[#22d3ee] text-sm bg-[#22d3ee]/10 px-3 py-1 rounded-full border border-[#22d3ee]/20 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm italic mb-4">{exp.desc}</p>
                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="text-slate-400 text-sm leading-relaxed flex gap-3">
                        <span className="text-[#4f8ef7] mt-1 flex-shrink-0">▸</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map(t => (
                      <span key={t} className="text-xs px-2 py-1 bg-[#4f8ef7]/10 text-[#4f8ef7] rounded border border-[#4f8ef7]/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
