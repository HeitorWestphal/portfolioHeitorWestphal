import { useCallback } from 'react'

const prefersReduced = typeof window !== 'undefined'
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
  : false

export function useCardTilt() {
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    e.currentTarget.style.transform =
      `perspective(1000px) rotateX(${y * -10}deg) rotateY(${x * 10}deg) translateY(-6px)`
  }, [])

  const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = ''
    e.currentTarget.style.transition = 'transform 0.5s ease'
    setTimeout(() => {
      if (e.currentTarget) e.currentTarget.style.transition = ''
    }, 500)
  }, [])

  return { handleMouseMove, handleMouseLeave }
}
