import AnimateIn from './AnimateIn'

export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-28 border-t border-[#1a1a1a]">
      <AnimateIn>
        <p className="text-xs text-[#555] tracking-widest uppercase mb-10">Contact</p>
      </AnimateIn>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        <AnimateIn delay={0.1}>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-snug mb-4">
            Let's build something together.
          </h2>
          <p className="text-[#666] leading-relaxed">
            Open to full-time roles, consulting, and interesting collaborations.
            Based in New Delhi — available for remote opportunities.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.2}>
          <div className="space-y-3">
            {[
              {
                label: 'Email',
                value: 'yashsethi2003@gmail.com',
                href: 'mailto:yashsethi2003@gmail.com',
              },
              {
                label: 'Phone',
                value: '+91 70428 72702',
                href: 'tel:+917042872702',
              },
              {
                label: 'LinkedIn',
                value: 'yash-sethi-1a08311a0',
                href: 'https://linkedin.com/in/yash-sethi-1a08311a0',
              },
              {
                label: 'GitHub',
                value: 'github.com/yash-sethi-24',
                href: 'https://github.com/yash-sethi-24',
              },
            ].map(c => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center justify-between px-5 py-4 bg-[#111] border border-[#1f1f1f] rounded-xl hover:border-[#2a2a2a] hover:bg-[#131313] transition-all group"
              >
                <div>
                  <p className="text-[#444] text-xs mb-0.5">{c.label}</p>
                  <p className="text-white text-sm">{c.value}</p>
                </div>
                <svg className="w-4 h-4 text-[#333] group-hover:text-[#666] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
