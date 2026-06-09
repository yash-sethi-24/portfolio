import AnimateIn from './AnimateIn'

export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-28">
      <AnimateIn>
        <p className="text-xs text-[#555] tracking-widest uppercase mb-10">About</p>
      </AnimateIn>

      <div className="grid md:grid-cols-2 gap-16">
        <AnimateIn delay={0.1}>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-snug mb-6">
            Engineer at the intersection of AI, voice, and distributed systems.
          </h2>
          <p className="text-[#666] leading-relaxed mb-4">
            I specialise in building production-grade infrastructure — CPaaS platforms, event-driven dialers,
            real-time media pipelines, and agentic AI systems. My work runs across BFSI, telecom, and fintech verticals.
          </p>
          <p className="text-[#666] leading-relaxed">
            Outside of systems work, I enjoy working on agentic AI products — automating complex workflows that
            used to take days down to minutes.
          </p>
        </AnimateIn>

        <div className="space-y-5">
          {[
            { degree: 'BTech Computer Science', school: 'Maharaja Surajmal Institute of Technology', detail: 'GPA 9.5 / 10', year: '2021–2025' },
            { degree: 'Class XII CBSE', school: 'The Indian School, New Delhi', detail: '95.6% · PCM 96.3%', year: '2021' },
            { degree: 'Class X CBSE', school: 'Ryan International School, Faridabad', detail: '94.8% · Maths 100%', year: '2019' },
          ].map((e, i) => (
            <AnimateIn key={e.degree} delay={0.1 + i * 0.1}>
              <div className="p-5 bg-[#111] border border-[#1f1f1f] rounded-2xl hover:border-[#2a2a2a] transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-white font-medium text-sm">{e.degree}</p>
                    <p className="text-[#555] text-xs mt-0.5">{e.school}</p>
                  </div>
                  <span className="text-[#444] text-xs whitespace-nowrap">{e.year}</span>
                </div>
                <p className="text-accent text-xs mt-3">{e.detail}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
