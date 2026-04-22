import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Bot, Workflow, Smartphone, Cloud } from 'lucide-react'
import { useCardTilt } from '../hooks/useCardTilt'

const pillars = [
  { icon: Bot, label: 'AI & LLMs', sub: 'GPT-4, Gemini, custom fine-tuning' },
  { icon: Workflow, label: 'Automations', sub: 'n8n-powered workflows at scale' },
  { icon: Smartphone, label: 'Mobile Apps', sub: 'React Native, Expo, Swift' },
  { icon: Cloud, label: 'Cloud Infra', sub: 'Supabase, Firebase, cloud-native' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }

export default function Company() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { handleMouseMove, handleMouseLeave } = useCardTilt()

  return (
    <section id="company" ref={ref} className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left — branding */}
          <motion.div variants={fadeUp} className="flex flex-col">
            <p className="font-mono-space text-neon text-sm tracking-widest">// COMPANY</p>
            <h2 className="font-space font-black text-5xl sm:text-6xl neon-text mt-2">Aether Tech</h2>
            <p className="font-inter text-white/70 text-lg mt-3">AI-Native. Global Scale. Built to ship.</p>
            <p className="font-inter text-muted text-sm leading-relaxed max-w-md mt-4">
              Aether Tech is a multi-product technology company building custom software, AI systems, and
              intelligent automations. Our mission: ship products that scale.
            </p>
            <div className="flex gap-4 mt-8 flex-wrap">
              <div className="gradient-border">
                <a
                  href="https://goaether.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block bg-neon text-white px-6 py-3 rounded-2xl font-space text-sm font-semibold hover:bg-neon/90 transition-colors z-10"
                >
                  Visit Website
                </a>
              </div>
              <a
                href="https://github.com/Aether-Tech"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-border text-white/70 rounded-2xl font-space text-sm hover:border-neon/50 hover:text-neon transition-all duration-200"
              >
                GitHub Org ↗
              </a>
            </div>
          </motion.div>

          {/* Right — pillars grid */}
          <motion.div variants={container} className="grid grid-cols-2 gap-4">
            {pillars.map(({ icon: Icon, label, sub }) => (
              <motion.div key={label} variants={fadeUp}>
                <div
                  className="holo-card p-5 flex flex-col gap-2 h-full"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  <Icon className="w-6 h-6 text-neon" />
                  <p className="font-space font-semibold text-white text-sm">{label}</p>
                  <p className="font-inter text-muted text-xs leading-snug">{sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <hr className="border-0 h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent mt-16" />
      </div>
    </section>
  )
}
