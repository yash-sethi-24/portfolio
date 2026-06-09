export default function About() {
  return (
    <section id="about" className="relative z-10">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-[#4f8ef7] text-sm tracking-[0.4em] uppercase mb-4">· about me ·</p>
            <h2 className="font-display text-5xl md:text-6xl tracking-widest text-white mb-8">WHO AM I</h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              Full-Stack Engineer specialising in Voice AI, Real-Time Systems, and Telephony.
              I build distributed communication platforms, event-driven backend systems, and
              real-time voice AI pipelines that scale.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6">
              At Oriserve I architected a complete CPaaS-grade platform — workspace-based
              multi-tenancy, a three-service distributed dialer, and a browser-based CCaaS SDK —
              processing <span className="text-[#4f8ef7] font-semibold">4 lakh+ daily calls</span> across
              BFSI and telecom verticals.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Previously at Finanshels, I built Agentic AI systems for automated bookkeeping,
              reducing financial processing timelines by ~75%. I thrive at the intersection of
              scalable distributed systems, real-time streaming, and applied AI.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: '4L+', label: 'Daily Calls Processed' },
              { value: '99.2%', label: 'Call Delivery Uptime' },
              { value: '~75%', label: 'Processing Time Reduced' },
              { value: '9.5', label: 'BTech GPA / 10' },
            ].map(s => (
              <div key={s.label} className="bg-[#080f1f] border border-[#4f8ef7]/10 rounded-2xl p-6 text-center hover:border-[#4f8ef7]/30 transition-colors">
                <div className="font-display text-4xl text-[#4f8ef7] tracking-wider mb-2">{s.value}</div>
                <div className="text-slate-500 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-20">
          <p className="text-[#4f8ef7] text-sm tracking-[0.4em] uppercase mb-8">· education ·</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { degree: 'BTech, Computer Science', institute: 'Maharaja Surajmal Institute of Technology', detail: 'GPA: 9.5/10', year: '2021–2025' },
              { degree: 'Class XII, CBSE', institute: 'The Indian School, New Delhi', detail: '95.6% Overall · PCM: 96.3%', year: '2021' },
              { degree: 'Class X, CBSE', institute: 'Ryan International School, Faridabad', detail: '94.8% Overall · Maths: 100%', year: '2019' },
            ].map(e => (
              <div key={e.degree} className="bg-[#080f1f] border border-[#4f8ef7]/10 rounded-2xl p-6 hover:border-[#4f8ef7]/30 transition-colors">
                <div className="text-[#22d3ee] text-xs tracking-widest uppercase mb-2">{e.year}</div>
                <div className="font-semibold text-white mb-1">{e.degree}</div>
                <div className="text-slate-400 text-sm mb-2">{e.institute}</div>
                <div className="text-[#4f8ef7] text-sm font-medium">{e.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
