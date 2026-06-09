export default function Hero() {
  return (
    <section id="hero" className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6">
      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#4f8ef7]/5 blur-3xl pointer-events-none" />

      <p className="text-[#4f8ef7] text-sm tracking-[0.4em] uppercase mb-6 font-medium">
        · a message from new delhi ·
      </p>

      <h1 className="font-display text-7xl md:text-[10rem] leading-none tracking-widest text-white mb-4">
        I AM YASH
      </h1>

      <h2 className="font-display text-2xl md:text-4xl tracking-[0.2em] text-[#22d3ee] mb-8">
        FULL-STACK ENGINEER · VOICE AI · REAL-TIME SYSTEMS
      </h2>

      <p className="max-w-xl text-slate-400 text-base leading-relaxed mb-12">
        Building distributed communication platforms, real-time voice AI pipelines,
        and agentic systems. Currently architecting CPaaS-grade infrastructure
        processing <span className="text-[#4f8ef7] font-semibold">4 lakh+ daily calls</span> at Oriserve.
      </p>

      <div className="flex gap-4 flex-wrap justify-center">
        <a
          href="#experience"
          className="px-8 py-3 bg-[#4f8ef7] text-white font-semibold rounded-full hover:bg-[#3a7ae8] transition-all hover:shadow-[0_0_30px_rgba(79,142,247,0.5)] text-sm tracking-wider uppercase"
        >
          View My Work
        </a>
        <a
          href="#contact"
          className="px-8 py-3 border border-[#4f8ef7]/40 text-[#4f8ef7] font-semibold rounded-full hover:border-[#4f8ef7] hover:bg-[#4f8ef7]/10 transition-all text-sm tracking-wider uppercase"
        >
          Contact Me
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
        <svg className="w-5 h-5 text-[#4f8ef7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
