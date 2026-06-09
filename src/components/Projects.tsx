import AnimateIn from './AnimateIn'

const projects = [
  {
    title: 'CPaaS Operator Dashboard',
    company: 'Oriserve',
    desc: 'Full-stack SaaS dashboard with workspace multi-tenancy, RBAC, real-time call analytics, live trunk monitoring, and in-browser AI voicebot demo. Cut client onboarding time by 70%.',
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Redis', 'WebSockets'],
    stat: '4L+ daily calls',
  },
  {
    title: 'Distributed Dialer Service',
    company: 'Oriserve',
    desc: 'Three-service architecture: BullMQ/Redis pulse orchestrator, load-balanced Asterisk PBX cluster, and WebSocket media streaming to AI voice agents.',
    tech: ['Node.js', 'BullMQ', 'Redis', 'Asterisk', 'Docker'],
    stat: '−50% call failures',
  },
  {
    title: 'Browser-Based CCaaS SDK',
    company: 'Oriserve',
    desc: 'JsSIP + WebRTC + SIP-over-WebSocket SDK with dynamic endpoint provisioning. Agents authenticate, join queues, and handle calls entirely from the browser.',
    tech: ['JsSIP', 'WebRTC', 'PJSIP', 'Asterisk'],
    stat: '~80% less provisioning',
  },
  {
    title: 'AI Bookkeeper & AI-PMS',
    company: 'Finanshels',
    desc: 'End-to-end agentic systems for financial data extraction, categorization, and bookkeeping from PDFs and spreadsheets using LangChain orchestration.',
    tech: ['NestJS', 'LangChain', 'FastAPI', 'OpenRouter'],
    stat: '~75% faster processing',
  },
  {
    title: 'VoiceBot Infrastructure',
    company: 'Yellow.ai',
    desc: 'Optimized enterprise voice bot systems and built a custom SSML-to-text parser for systematic TTS benchmarking across deployments.',
    tech: ['Asterisk', 'Golang', 'Kamailio', 'Docker'],
    stat: '+30% throughput',
  },
  {
    title: 'More on GitHub',
    company: 'Personal',
    desc: 'Check out my GitHub profile for open source work, experiments, and personal projects.',
    tech: [],
    stat: '↗ View profile',
    placeholder: true,
    link: 'https://github.com/yash-sethi-24',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-28 border-t border-[#1a1a1a]">
      <AnimateIn>
        <p className="text-xs text-[#555] tracking-widest uppercase mb-10">Projects</p>
      </AnimateIn>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p, i) => (
          <AnimateIn key={i} delay={i * 0.06}>
            {p.link ? (
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="h-full flex flex-col p-5 rounded-2xl border border-dashed border-[#1f1f1f] hover:border-[#333] hover:bg-[#0f0f0f] transition-all group">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <p className="text-white font-medium text-sm group-hover:text-accent transition-colors">{p.title}</p>
                    <p className="text-[#444] text-xs mt-0.5">{p.company}</p>
                  </div>
                  <span className="text-xs text-accent bg-accent/10 px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">{p.stat}</span>
                </div>
                <p className="text-[#555] text-sm leading-relaxed">{p.desc}</p>
              </a>
            ) : (
            <div className={`h-full flex flex-col p-5 rounded-2xl border transition-all group bg-[#111] border-[#1f1f1f] hover:border-[#2a2a2a] hover:bg-[#131313]`}>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <p className="text-white font-medium text-sm">{p.title}</p>
                  <p className="text-[#444] text-xs mt-0.5">{p.company}</p>
                </div>
                <span className="text-xs text-accent bg-accent/10 px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">
                  {p.stat}
                </span>
              </div>
              <p className="text-[#666] text-sm leading-relaxed flex-1 mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tech.map(t => (
                  <span key={t} className="text-xs px-2 py-0.5 bg-[#161616] border border-[#222] text-[#555] rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            )}
          </AnimateIn>
        ))}
      </div>
    </section>
  )
}
