import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useCardTilt } from '../hooks/useCardTilt'

const timeline = [
  { year: '2023', text: '23rd nationally in F1 in Schools. Best-placed rookie team.' },
  { year: '2024', text: 'Febrace finalist — scientific initiation research.' },
  { year: '2025', text: 'Founded Aether Tech. First product shipped: ION.' },
  { year: '2025', text: 'Building AI-native SaaS products at scale.' },
]

const attributes = [
  { label: 'ROLE', value: 'Back-End Engineer' },
  { label: 'SPECIALTY', value: 'AI & Automation' },
  { label: 'LOCATION', value: 'Brazil' },
  { label: 'AGE', value: '19' },
  { label: 'COMPANY', value: 'Aether Tech' },
  { label: 'FOCUS', value: 'Mobile + SaaS' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { handleMouseMove, handleMouseLeave } = useCardTilt()

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 lg:py-32 relative"
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.07) 0%, transparent 50%), #07070F',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <p className="font-mono-space text-neon text-sm tracking-widest">// ABOUT</p>
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-white mt-2">The Story</h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12"
        >
          {/* Timeline card */}
          <motion.div variants={fadeUp}>
            <div
              className="holo-card p-8"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="border-l-2 border-neon/30 pl-6 flex flex-col gap-8">
                {timeline.map(({ year, text }) => (
                  <div key={year + text} className="relative">
                    <div className="absolute -left-[1.625rem] top-1.5 w-3 h-3 rounded-full bg-neon" />
                    <p className="font-mono-space text-cyan text-xs mb-1">{year}</p>
                    <p className="font-inter text-white/70 text-sm">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Attributes grid */}
          <motion.div variants={container} className="grid grid-cols-2 gap-4">
            {attributes.map(({ label, value }, i) => (
              <motion.div key={label} variants={fadeUp} style={{ transitionDelay: `${i * 60}ms` }}>
                <div
                  className="holo-card p-5 flex flex-col gap-1 h-full"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  <p className="font-mono-space text-muted text-xs uppercase tracking-widest">{label}</p>
                  <p className="font-space font-semibold text-white text-base">{value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
