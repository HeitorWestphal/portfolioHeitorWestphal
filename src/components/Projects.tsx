import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Smartphone, Bot, BookOpen, Building2 } from 'lucide-react'
import { cn } from '../lib/utils'
import { useCardTilt } from '../hooks/useCardTilt'

type Category = 'All' | 'Mobile' | 'AI' | 'SaaS' | 'Web'

interface Project {
  name: string
  initials: string
  description: string
  rarity: string
  rarityColor: string
  gradient: string
  Icon: React.ElementType
  traits: { type: string; value: string }[]
  github: string
  tech: string
  categories: Category[]
}

const projects: Project[] = [
  {
    name: 'ION',
    initials: 'ION',
    description:
      'Intelligent personal assistant for Android & iOS. AI chat, calendar, financial control and reminders — all in one native mobile app.',
    rarity: 'LEGENDARY',
    rarityColor: 'bg-gold text-background',
    gradient: 'from-[#1a0533] to-[#0d1a3a]',
    Icon: Smartphone,
    traits: [
      { type: 'TYPE', value: 'Mobile App' },
      { type: 'STACK', value: 'React Native + Expo' },
      { type: 'BACKEND', value: 'Supabase + Firebase' },
      { type: 'LANG', value: 'TypeScript' },
    ],
    github: 'https://github.com/Aether-Tech/ION',
    tech: 'React Native',
    categories: ['Mobile', 'AI'],
  },
  {
    name: 'iON Swift',
    initials: 'iOS',
    description:
      'Native iOS rebuild of ION in Swift. Same intelligent assistant experience, fully optimized for Apple\'s ecosystem.',
    rarity: 'RARE',
    rarityColor: 'bg-neon text-white',
    gradient: 'from-[#1a1a2e] to-[#0d2137]',
    Icon: Smartphone,
    traits: [
      { type: 'TYPE', value: 'iOS App' },
      { type: 'STACK', value: 'SwiftUI' },
      { type: 'PLATFORM', value: 'iOS' },
      { type: 'LANG', value: 'Swift' },
    ],
    github: 'https://github.com/Aether-Tech/iON-Swift',
    tech: 'Swift',
    categories: ['Mobile', 'AI'],
  },
  {
    name: 'CookieAI',
    initials: 'CAI',
    description:
      'AI-powered iOS application built in Swift. Cookie-powered intelligence delivering smart, delightful micro-interactions.',
    rarity: 'RARE',
    rarityColor: 'bg-cyan text-background',
    gradient: 'from-[#002a2a] to-[#001a3a]',
    Icon: Bot,
    traits: [
      { type: 'TYPE', value: 'iOS App' },
      { type: 'STACK', value: 'Swift' },
      { type: 'CATEGORY', value: 'AI' },
      { type: 'PLATFORM', value: 'iOS' },
    ],
    github: 'https://github.com/Aether-Tech/CookieAI-Swift',
    tech: 'Swift',
    categories: ['Mobile', 'AI'],
  },
  {
    name: 'EstudAI',
    initials: 'EDU',
    description:
      'AI study companion. Powered by LLMs to help students learn faster, generate summaries, and organize their academic life.',
    rarity: 'UNCOMMON',
    rarityColor: 'bg-emerald-500 text-white',
    gradient: 'from-[#0a2a1a] to-[#0d1a2a]',
    Icon: BookOpen,
    traits: [
      { type: 'TYPE', value: 'EdTech' },
      { type: 'CATEGORY', value: 'AI / LLM' },
      { type: 'TARGET', value: 'Students' },
      { type: 'LANG', value: 'TypeScript' },
    ],
    github: 'https://github.com/Aether-Tech/EstudAI',
    tech: 'TypeScript',
    categories: ['AI', 'Web'],
  },
  {
    name: 'ClinicaPost',
    initials: 'CLN',
    description:
      'Healthcare management platform. Digital infrastructure for clinics — scheduling, patient records, and operational workflows.',
    rarity: 'UNCOMMON',
    rarityColor: 'bg-pink text-white',
    gradient: 'from-[#2a0a1a] to-[#1a0d2a]',
    Icon: Building2,
    traits: [
      { type: 'TYPE', value: 'SaaS' },
      { type: 'CATEGORY', value: 'HealthTech' },
      { type: 'FOCUS', value: 'Clinics' },
      { type: 'LANG', value: 'TypeScript' },
    ],
    github: 'https://github.com/Aether-Tech/ClinicaPost',
    tech: 'TypeScript',
    categories: ['SaaS', 'Web'],
  },
]

const tabs: Category[] = ['All', 'Mobile', 'AI', 'SaaS', 'Web']

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Projects() {
  const [active, setActive] = useState<Category>('All')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { handleMouseMove, handleMouseLeave } = useCardTilt()

  const filtered = active === 'All' ? projects : projects.filter((p) => p.categories.includes(active))

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 lg:py-32"
      style={{
        background:
          'radial-gradient(ellipse at 80% 50%, rgba(255,45,120,0.05) 0%, transparent 50%), #07070F',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        <motion.div variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          <p className="font-mono-space text-pink text-sm tracking-widest">// PROJECTS</p>
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-white mt-2">The Collection</h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="flex gap-3 mt-8 flex-wrap"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={cn(
                'px-4 py-1.5 rounded-full font-space text-sm transition-all duration-200',
                active === tab
                  ? 'bg-neon text-white'
                  : 'border border-border text-muted hover:border-neon/40 transition-colors'
              )}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
        >
          {filtered.map((project) => (
            <motion.div key={project.name} variants={fadeUp}>
              <div
                className="holo-card p-0 overflow-hidden cursor-pointer group flex flex-col h-full"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                {/* Card top */}
                <div
                  className={cn(
                    'relative h-48 bg-gradient-to-br flex items-center justify-center overflow-hidden',
                    project.gradient
                  )}
                >
                  <span className="font-space font-black text-6xl text-white/10 select-none group-hover:scale-110 transition-transform duration-500 z-0">
                    {project.initials}
                  </span>
                  {/* Mock UI wireframe overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="flex flex-col gap-1 opacity-20 w-32">
                      <div className="h-1 bg-white/60 rounded w-full" />
                      <div className="h-1 bg-white/40 rounded w-3/4" />
                      <div className="h-1 bg-white/30 rounded w-1/2" />
                    </div>
                  </div>
                  <span
                    className={cn(
                      'absolute top-3 right-3 px-2.5 py-0.5 rounded-full font-space font-bold text-xs',
                      project.rarityColor
                    )}
                  >
                    {project.rarity}
                  </span>
                </div>

                {/* Card body */}
                <div className="p-5 flex flex-col gap-3 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-space font-bold text-white text-lg">{project.name}</p>
                    <project.Icon className="w-5 h-5 text-muted" />
                  </div>
                  <p className="font-inter text-muted text-sm leading-relaxed">{project.description}</p>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {project.traits.map(({ type, value }) => (
                      <div key={type} className="bg-background rounded-lg px-3 py-2">
                        <p className="font-mono-space text-muted/60 text-[10px] uppercase">{type}</p>
                        <p className="font-space text-white/80 text-xs font-medium mt-0.5">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card footer */}
                <div className="border-t border-border/50 px-5 py-3 flex items-center justify-between">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-space text-xs text-neon hover:text-cyan transition-colors flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View on GitHub <ExternalLink size={12} />
                  </a>
                  <span className="font-mono-space text-xs text-muted/50">{project.tech}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
