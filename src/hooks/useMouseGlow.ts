import { useEffect } from 'react'

export function useMouseGlow() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const glow = document.getElementById('cursor-glow')
    if (!glow) return

    let rafId: number
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        glow.style.left = e.clientX + 'px'
        glow.style.top = e.clientY + 'px'
      })
    }

    window.addEventListener('mousemove', move, { passive: true })
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(rafId)
    }
  }, [])
}
