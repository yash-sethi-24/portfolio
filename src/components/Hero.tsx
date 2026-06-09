import { motion } from 'framer-motion'

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: 'easeOut' as const },
})

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center max-w-5xl mx-auto px-6 pt-24 pb-16">
      <motion.p {...fade(0.1)} className="text-[#555] text-base mb-3 font-medium">
        Hi, I'm
      </motion.p>

      <motion.h1 {...fade(0.2)} className="font-display font-extrabold text-6xl md:text-8xl lg:text-9xl leading-none tracking-tight text-white mb-4">
        Yash Sethi.
      </motion.h1>

      <motion.p {...fade(0.35)} className="text-xl md:text-2xl text-[#777] font-light mb-5 max-w-2xl leading-snug">
        Software Engineer — {' '}
        <span className="text-[#bbb] font-normal">full-stack</span>,{' '}
        <span className="text-[#bbb] font-normal">distributed systems</span>, and{' '}
        <span className="text-[#bbb] font-normal">applied AI</span>.
      </motion.p>

      <motion.p {...fade(0.42)} className="text-[#555] text-base max-w-xl leading-relaxed mb-10">
        2+ years shipping production infrastructure — high-throughput distributed dialers,
        real-time media pipelines, agentic AI systems, and scalable backend platforms.
      </motion.p>

      <motion.div {...fade(0.55)} className="flex flex-wrap gap-3 items-center">
        <a
          href="#experience"
          className="px-6 py-2.5 bg-white text-black text-sm font-medium rounded-full hover:bg-[#e5e5e5] transition-colors"
        >
          View my work
        </a>
        <a
          href="#contact"
          className="px-6 py-2.5 border border-[#333] text-[#aaa] text-sm font-medium rounded-full hover:border-[#555] hover:text-white transition-all"
        >
          Get in touch
        </a>
        <a
          href="https://linkedin.com/in/yash-sethi-1a08311a0"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2.5 text-[#555] text-sm hover:text-white transition-colors"
        >
          LinkedIn ↗
        </a>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="mt-20 h-px bg-gradient-to-r from-[#2a2a2a] via-[#333] to-transparent"
      />

      <motion.div {...fade(0.8)} className="mt-10 flex flex-wrap gap-10">
        {[
          { value: '2+', label: 'Years of experience' },
          { value: '4L+', label: 'Daily calls at scale' },
          { value: '5+', label: 'Companies shipped for' },
          { value: '9.5', label: 'BTech GPA' },
        ].map(s => (
          <div key={s.label}>
            <div className="text-white font-display font-bold text-2xl">{s.value}</div>
            <div className="text-[#444] text-xs mt-0.5">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
