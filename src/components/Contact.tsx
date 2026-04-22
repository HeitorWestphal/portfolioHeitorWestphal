import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, Globe } from 'lucide-react'

const EMAIL = 'heitordbw2006@gmail.com'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback: select text
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="min-h-[60vh] py-24 relative"
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.2) 0%, transparent 60%), #07070F',
      }}
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="max-w-2xl mx-auto px-6 text-center flex flex-col items-center gap-8"
      >
        <motion.div variants={fadeUp}>
          <p className="font-mono-space text-neon text-sm tracking-widest">// CONTACT</p>
        </motion.div>

        <motion.div variants={fadeUp}>
          <h2 className="font-space font-black text-5xl sm:text-7xl text-white leading-none">
            Let's Build
          </h2>
          <h2 className="font-space font-black text-5xl sm:text-7xl leading-none neon-text">
            Something Legendary
          </h2>
        </motion.div>

        <motion.p variants={fadeUp} className="font-inter text-muted text-base max-w-md">
          Open to freelance projects, collaborations, and full-time opportunities. Based in Brazil,
          working globally.
        </motion.p>

        {/* Email CTA */}
        <motion.div variants={fadeUp} className="gradient-border w-full max-w-sm">
          <div className="holo-card p-4 flex items-center justify-between gap-4 w-full">
            <span className="font-mono-space text-white text-sm truncate">{EMAIL}</span>
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-neon rounded-xl font-space text-xs text-white hover:bg-neon/80 transition-colors flex-shrink-0"
              aria-label="Copy email address"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </motion.div>

        {/* Social links */}
        <motion.div variants={fadeUp} className="flex items-center gap-6 flex-wrap justify-center">
          <a
            href="https://github.com/HeitorWestphal"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-inter text-muted text-sm hover:text-white transition-colors"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href="https://github.com/Aether-Tech"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-inter text-muted text-sm hover:text-white transition-colors"
          >
            <Github size={16} /> Aether Tech
          </a>
          <a
            href="https://goaether.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-inter text-muted text-sm hover:text-white transition-colors"
          >
            <Globe size={16} /> Aether Website
          </a>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <div className="mt-24 border-t border-border/20 py-6 text-center">
        <p className="font-mono-space text-muted/30 text-xs">
          © 2025 Heitor Westphal · Aether Tech · Edition 1 of 1
        </p>
      </div>
    </section>
  )
}
