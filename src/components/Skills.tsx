import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Brain, Server, Smartphone, Layers } from 'lucide-react'
import { useCardTilt } from '../hooks/useCardTilt'

const categories = [
  {
    icon: Brain,
    name: 'AI / ML',
    skills: ['TensorFlow', 'scikit-learn', 'Pandas', 'Jupyter', 'Apache Spark', 'Anaconda'],
  },
  {
    icon: Server,
    name: 'Back-End',
    skills: ['Python', 'Java', 'JavaScript', 'Node.js', 'Supabase', 'Firebase'],
  },
  {
    icon: Smartphone,
    name: 'Mobile',
    skills: ['React Native', 'Expo', 'TypeScript', 'Android Studio', 'Swift'],
  },
  {
    icon: Layers,
    name: 'Tools & Design',
    skills: ['Figma', 'Git', 'Linux', 'After Effects', 'Unreal Engine', 'Arduino'],
  },
]

const allSkills = categories.flatMap((c) => c.skills)
const marqueeItems = [...allSkills, ...allSkills]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { handleMouseMove, handleMouseLeave } = useCardTilt()

  return (
    <section id="skills" ref={ref} className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          <p className="font-mono-space text-cyan text-sm tracking-widest">// SKILLS</p>
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-white mt-2">Attributes</h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
        >
          {categories.map(({ icon: Icon, name, skills }) => (
            <motion.div key={name} variants={fadeUp}>
              <div
                className="holo-card p-6 flex flex-col gap-4 h-full"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <Icon className="w-8 h-8 text-neon" />
                <p className="font-space font-semibold text-white text-sm uppercase tracking-wide">{name}</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 bg-neon/10 border border-neon/20 rounded-md font-mono-space text-xs text-neon/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Marquee rarity bar */}
        <div className="overflow-hidden mt-10 pb-2">
          <div className="flex whitespace-nowrap animate-marquee">
            {marqueeItems.map((skill, i) => (
              <span
                key={i}
                className="font-mono-space text-xs text-muted/50 uppercase tracking-widest px-4 border-r border-border flex-shrink-0"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
