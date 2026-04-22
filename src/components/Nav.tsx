import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '../lib/utils'

const links = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Company', id: 'company' },
  { label: 'Contact', id: 'contact' },
]

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-[rgba(7,7,15,0.8)] backdrop-blur-[20px] border-b border-border/30'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 flex items-center justify-between h-16">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center"
            aria-label="Home"
          >
            <img src="/favicon.png" alt="HW" className="h-14 w-14 object-contain scale-125" style={{ filter: 'brightness(0) invert(1)' }} />
          </button>

          <div className="hidden md:flex gap-8">
            {links.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={cn(
                  'font-space text-sm transition-colors duration-200',
                  active === id ? 'text-white neon-text' : 'text-muted hover:text-white'
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollTo('contact')}
              className="hidden md:block px-5 py-2 border border-neon/50 rounded-xl font-space text-sm text-neon hover:bg-neon/10 transition-all duration-200"
            >
              Hire Me
            </button>
            <button
              className="md:hidden text-muted hover:text-white transition-colors"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          'fixed inset-0 z-[100] transition-all duration-300',
          open ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        <div
          className={cn(
            'absolute inset-0 bg-background/60 backdrop-blur-sm transition-opacity duration-300',
            open ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            'absolute top-0 right-0 h-full w-72 bg-surface/95 backdrop-blur-xl border-l border-border flex flex-col p-8 transition-transform duration-300',
            open ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <button
            className="self-end text-muted hover:text-white mb-10 transition-colors"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
          <div className="flex flex-col gap-6">
            {links.map(({ label, id }) => (
              <button
                key={id}
                className="font-space text-lg text-muted hover:text-white transition-colors text-left"
                onClick={() => { scrollTo(id); setOpen(false) }}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => { scrollTo('contact'); setOpen(false) }}
              className="mt-4 px-5 py-3 border border-neon/50 rounded-xl font-space text-sm text-neon hover:bg-neon/10 transition-all text-center"
            >
              Hire Me
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
