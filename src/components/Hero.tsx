import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const traits = ['Python', 'TypeScript', 'React Native', 'TensorFlow', 'Java', 'Supabase', 'Node.js', 'Expo']

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay },
})

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const colors = ['#6C63FF', '#00F5FF']
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(Math.random() * 0.4 + 0.2),
      radius: Math.random() * 1.5 + 1,
      opacity: Math.random() * 0.3 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))

    let animId: number
    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -10) { p.y = window.innerHeight + 10; p.x = Math.random() * window.innerWidth }
        if (p.x < -10) p.x = window.innerWidth + 10
        if (p.x > window.innerWidth + 10) p.x = -10
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.opacity
        ctx.fill()
      })
      ctx.globalAlpha = 1
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 30% 50%, rgba(108,99,255,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(0,245,255,0.08) 0%, transparent 50%), #07070F',
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0 py-24 lg:py-0 min-h-screen w-full z-10">
        {/* LEFT */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 z-10">
          <motion.div {...fadeUp(0.1)}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neon/30 bg-neon/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-space text-xs tracking-widest text-white/70 uppercase">
                Available for projects
              </span>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.15)} className="flex flex-col gap-1">
            <p className="font-mono-space text-cyan text-sm tracking-[0.3em]">001 / HEITOR WESTPHAL</p>
            <h1 className="font-space font-bold text-6xl sm:text-7xl lg:text-8xl text-white leading-none">
              Heitor
            </h1>
            <h1 className="font-space font-bold text-6xl sm:text-7xl lg:text-8xl leading-none neon-text">
              Westphal
            </h1>
          </motion.div>

          <motion.div {...fadeUp(0.2)} className="flex flex-col gap-3">
            <p className="font-inter text-lg text-muted">Back-End Engineer · AI Builder · Founder</p>
            <p className="font-inter text-sm sm:text-base text-white/60 max-w-md leading-relaxed">
              19-year-old Brazilian developer building AI-native products at Aether Tech. Obsessed with
              back-end systems, machine learning, and shipping things that actually work.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.25)} className="flex flex-wrap gap-2">
            {traits.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 border border-border rounded-lg bg-surface font-mono-space text-xs text-muted"
              >
                {t}
              </span>
            ))}
          </motion.div>

          <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center gap-3">
            <div className="gradient-border">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="relative block bg-neon text-white font-space font-semibold text-sm px-8 py-3.5 rounded-[22px] hover:bg-neon/90 transition-all duration-200 z-10"
              >
                View Projects
              </button>
            </div>
            <a
              href="https://github.com/HeitorWestphal"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border text-white/70 font-space text-sm px-6 py-3.5 rounded-2xl hover:border-cyan/50 hover:text-cyan transition-all duration-200"
            >
              GitHub ↗
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="font-space font-bold text-2xl text-white">40+</span>
              <span className="font-inter text-xs text-muted uppercase tracking-widest">Repos</span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="flex flex-col">
              <span className="font-space font-bold text-2xl text-white">19</span>
              <span className="font-inter text-xs text-muted uppercase tracking-widest">Followers</span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="flex flex-col">
              <span className="font-space font-bold text-2xl text-white">2024</span>
              <span className="font-inter text-xs text-muted uppercase tracking-widest">Febrace Finalist</span>
            </div>
          </motion.div>
        </div>

        {/* RIGHT — Avatar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="w-full lg:w-1/2 flex items-center justify-center z-10"
        >
          <div className="relative">
            {/* Orbit rings */}
            <div
              className="absolute inset-0 rounded-full border border-neon/20 opacity-20 pointer-events-none"
              style={{
                width: '130%',
                height: '130%',
                top: '-15%',
                left: '-15%',
                animation: 'spin 120s linear infinite',
                borderStyle: 'dashed',
              }}
            />
            <div
              className="absolute inset-0 rounded-full border border-cyan/20 opacity-20 pointer-events-none"
              style={{
                width: '160%',
                height: '160%',
                top: '-30%',
                left: '-30%',
                animation: 'spin 80s linear infinite reverse',
                borderStyle: 'dotted',
              }}
            />

            {/* Rarity badge */}
            <span className="absolute -top-3 -right-3 z-20 px-3 py-1 rounded-full bg-gold text-background font-space font-bold text-xs tracking-wider">
              LEGENDARY
            </span>

            {/* Avatar frame */}
            <div className="gradient-border w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 relative">
              <div className="relative rounded-[20px] overflow-hidden w-full h-full">
                <img
                  src="/foto.jpeg"
                  alt="Heitor Westphal"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />

                {/* Frosted metadata strip */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-surface/95 to-transparent rounded-b-[20px] flex flex-col justify-end p-4">
                  <p className="font-space font-bold text-white text-base">Heitor Westphal #001</p>
                  <p className="font-mono-space text-cyan text-xs">Back-End · AI · Founder</p>
                </div>
              </div>
            </div>

            {/* Edition info */}
            <span className="absolute -bottom-7 left-0 font-mono-space text-muted text-xs">
              Edition 1 of 1
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
