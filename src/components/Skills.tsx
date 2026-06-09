import AnimateIn from './AnimateIn'

const groups = [
  { label: 'Frontend', skills: ['React', 'Next.js', 'Vite', 'TypeScript', 'Tailwind CSS', 'Streamlit', 'Webflow'] },
  { label: 'Backend', skills: ['Node.js', 'NestJS', 'Express', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Redis', 'BullMQ', 'REST APIs', 'WebSockets'] },
  { label: 'Infrastructure', skills: ['Docker', 'AWS', 'CI/CD', 'Linux', 'Bash'] },
  { label: 'Voice & Telephony', skills: ['Asterisk PBX', 'PJSIP', 'AMI', 'ARI', 'SIP Trunking', 'WebRTC', 'RTP/SRTP', 'JsSIP', 'Kamailio', 'SIP-over-WebSocket', 'CCaaS'] },
  { label: 'AI & Agentic', skills: ['LangChain', 'Agentic AI', 'OpenAI APIs', 'RAG Pipelines', 'STT/TTS', 'AI Voice Agents', 'Prompt Engineering'] },
  { label: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'Golang', 'C++', 'SQL'] },
]

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-28 border-t border-[#1a1a1a]">
      <AnimateIn>
        <p className="text-xs text-[#555] tracking-widest uppercase mb-10">Skills</p>
      </AnimateIn>

      <div className="grid md:grid-cols-2 gap-8">
        {groups.map((g, i) => (
          <AnimateIn key={g.label} delay={i * 0.07}>
            <div>
              <p className="text-[#444] text-xs uppercase tracking-widest mb-3">{g.label}</p>
              <div className="flex flex-wrap gap-2">
                {g.skills.map(s => (
                  <span
                    key={s}
                    className="text-sm px-3 py-1.5 bg-[#111] border border-[#1f1f1f] text-[#888] rounded-lg hover:border-[#333] hover:text-white transition-all cursor-default"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </AnimateIn>
        ))}
      </div>
    </section>
  )
}
