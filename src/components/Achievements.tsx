import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, FlaskConical, Zap } from 'lucide-react'
import { useCardTilt } from '../hooks/useCardTilt'

const achievements = [
  {
    icon: Trophy,
    year: '2023',
    title: 'F1 in Schools — National',
    sub: '23rd place nationally. Best-placed rookie team in the competition.',
  },
  {
    icon: FlaskConical,
    year: '2024',
    title: 'Febrace Finalist',
    sub: "Scientific initiation research finalist at Brazil's largest science fair.",
  },
  {
    icon: Zap,
    year: '2025',
    title: 'Aether Tech Founded',
    sub: 'Launched an AI-native technology company at age 19.',
  },
]

const marqueeText =
  'BACK-END ENGINEERING · AI SYSTEMS · MOBILE DEVELOPMENT · AUTOMATION · MACHINE LEARNING · REACT NATIVE · PYTHON · TYPESCRIPT · SUPABASE · '
const repeated = marqueeText.repeat(6)

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Achievements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { handleMouseMove, handleMouseLeave } = useCardTilt()

  return (
    <section id="achievements" ref={ref} className="py-24" style={{ background: '#07070F' }}>
      <div className="max-w-5xl mx-auto px-6 sm:px-8 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          <p className="font-mono-space text-gold text-sm tracking-widest">// PROVENANCE</p>
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-white mt-2">Achievements</h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12"
        >
          {achievements.map(({ icon: Icon, year, title, sub }) => (
            <motion.div key={title} variants={fadeUp}>
              <div
                className="holo-card p-7 flex flex-col items-center text-center gap-3 h-full"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <Icon className="w-10 h-10 text-gold" />
                <p className="font-mono-space text-gold text-xs tracking-widest">{year}</p>
                <p className="font-space font-bold text-white text-base">{title}</p>
                <p className="font-inter text-muted text-xs leading-snug">{sub}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Marquee quote strip */}
      <div className="overflow-hidden border-t border-b border-border/40 py-4 mt-16">
        <div
          className="flex whitespace-nowrap"
          style={{ animation: 'marquee-33 25s linear infinite' }}
        >
          <span className="font-mono-space text-xs text-muted/40 tracking-widest uppercase">
            {repeated}
          </span>
        </div>
      </div>
    </section>
  )
}
