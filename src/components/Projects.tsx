const projects = [
  {
    title: 'CPaaS Dashboard Platform',
    company: 'Oriserve',
    desc: 'Full-stack SaaS operator dashboard with workspace-based multi-tenancy, RBAC, phone number provisioning, real-time call analytics, live trunk monitoring, and an in-browser Agentic AI voicebot demo. Reduced client onboarding time by 70%.',
    tech: ['React', 'Vite', 'TypeScript', 'Node.js', 'MongoDB', 'Redis', 'WebSockets'],
    stats: '4L+ daily calls',
    color: '#4f8ef7',
  },
  {
    title: 'Distributed Dialer Service',
    company: 'Oriserve',
    desc: 'Three-service distributed dialer: BullMQ/Redis queueing with 3-second pulse orchestration, Asterisk PBX call origination across a load-balanced multi-node cluster, and WebSocket media streaming to AI voice agents.',
    tech: ['Node.js', 'BullMQ', 'Redis', 'Asterisk', 'WebSockets', 'Docker'],
    stats: '50% fewer call failures',
    color: '#22d3ee',
  },
  {
    title: 'Browser-Based CCaaS SDK',
    company: 'Oriserve',
    desc: 'Browser-native agent communication SDK using JsSIP, WebRTC, and SIP-over-WebSocket with dynamic endpoint provisioning via Asterisk Sorcery/PJSIP. Reduced provisioning effort by ~80%.',
    tech: ['JsSIP', 'WebRTC', 'SIP-over-WebSocket', 'PJSIP', 'Asterisk'],
    stats: '~80% less provisioning',
    color: '#7c3aed',
  },
  {
    title: 'AI Bookkeeper & AI-PMS',
    company: 'Finanshels',
    desc: 'End-to-end Agentic AI systems for automated financial data extraction, categorization, and bookkeeping. Includes automated bank statement parsing from PDFs and spreadsheets using LangChain orchestration pipelines.',
    tech: ['NestJS', 'LangChain', 'FastAPI', 'NextJS', 'OpenRouter', 'PostgreSQL'],
    stats: '~75% faster processing',
    color: '#4f8ef7',
  },
  {
    title: 'VoiceBot Infrastructure',
    company: 'Yellow.ai',
    desc: 'Optimized AI-driven voice bot systems and built a custom SSML-to-text parser for benchmarking production TTS services across enterprise voice bot deployments.',
    tech: ['Asterisk', 'Golang', 'Kamailio', 'Docker', 'SIP'],
    stats: '~30% throughput boost',
    color: '#22d3ee',
  },
  {
    title: 'GitHub Projects',
    company: 'Personal',
    desc: 'Sample project placeholder — open source and personal projects coming soon. Check back or view GitHub profile for latest work.',
    tech: ['Various'],
    stats: 'Coming soon',
    color: '#7c3aed',
    placeholder: true,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative z-10">
      <div className="section-container">
        <p className="text-[#4f8ef7] text-sm tracking-[0.4em] uppercase mb-4">· things i've built ·</p>
        <h2 className="font-display text-5xl md:text-6xl tracking-widest text-white mb-16">PROJECTS</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div
              key={i}
              className={`bg-[#080f1f] border rounded-2xl p-6 flex flex-col transition-all hover:shadow-lg group ${p.placeholder ? 'border-dashed border-[#4f8ef7]/10 opacity-60' : 'border-[#4f8ef7]/10 hover:border-[#4f8ef7]/30'}`}
              style={{ '--glow': p.color } as React.CSSProperties}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-white text-lg leading-snug">{p.title}</h3>
                  <p className="text-sm mt-1" style={{ color: p.color }}>{p.company}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full border whitespace-nowrap"
                  style={{ color: p.color, borderColor: `${p.color}30`, background: `${p.color}10` }}>
                  {p.stats}
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-5">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map(t => (
                  <span key={t} className="text-xs px-2 py-1 bg-white/5 text-slate-400 rounded border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
