const skillGroups = [
  {
    category: 'Frontend',
    icon: '🖥️',
    skills: ['React', 'Next.js', 'Vite', 'TypeScript', 'Tailwind CSS', 'Streamlit', 'HTML/CSS', 'Webflow'],
  },
  {
    category: 'Backend / Systems',
    icon: '⚙️',
    skills: ['Node.js', 'Express', 'NestJS', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Redis', 'BullMQ', 'WebSockets', 'REST APIs', 'Docker', 'CI/CD', 'AWS'],
  },
  {
    category: 'Voice / Telephony',
    icon: '📡',
    skills: ['Asterisk PBX', 'PJSIP', 'AMI', 'ARI', 'SIP Trunking', 'WebRTC', 'RTP/SRTP', 'JsSIP', 'Kamailio', 'SIP-over-WebSocket', 'CCaaS'],
  },
  {
    category: 'AI / Agentic',
    icon: '🤖',
    skills: ['LangChain', 'Agentic AI', 'OpenAI APIs', 'RAG Pipelines', 'STT/TTS', 'AI Voice Agents', 'Prompt Engineering'],
  },
  {
    category: 'Languages',
    icon: '💻',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Golang', 'C++', 'SQL', 'Bash', 'Linux'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative z-10">
      <div className="section-container">
        <p className="text-[#4f8ef7] text-sm tracking-[0.4em] uppercase mb-4">· technical arsenal ·</p>
        <h2 className="font-display text-5xl md:text-6xl tracking-widest text-white mb-16">MY SKILLS</h2>

        <div className="space-y-10">
          {skillGroups.map(group => (
            <div key={group.category}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">{group.icon}</span>
                <h3 className="text-[#22d3ee] font-semibold tracking-wider uppercase text-sm">{group.category}</h3>
                <div className="flex-1 h-px bg-[#4f8ef7]/10" />
              </div>
              <div className="flex flex-wrap gap-3">
                {group.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-[#080f1f] border border-[#4f8ef7]/15 rounded-full text-sm text-slate-300 hover:border-[#4f8ef7]/50 hover:text-[#4f8ef7] hover:shadow-[0_0_15px_rgba(79,142,247,0.15)] transition-all cursor-default"
                  >
                    {skill}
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
