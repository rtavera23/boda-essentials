import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

interface UseInViewOptions {
  rootMargin?: string
  threshold?: number
  once?: boolean
}

function isAlreadyVisible(node: HTMLElement) {
  const rect = node.getBoundingClientRect()
  const vh = window.innerHeight || document.documentElement.clientHeight
  return rect.top < vh * 0.95 && rect.bottom > 0
}

export function useInView<T extends HTMLElement>({
  rootMargin = '0px 0px -5% 0px',
  threshold = 0.08,
  once = true,
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      setInView(true)
      return
    }

    const node = ref.current
    if (!node) return

    if (isAlreadyVisible(node)) {
      setInView(true)
      if (once) return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin, threshold },
    )

    observer.observe(node)

    // Safety: never leave content permanently hidden if IO fails
    const fallback = window.setTimeout(() => setInView(true), 2500)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [reducedMotion, rootMargin, threshold, once])

  return { ref, inView }
}
