import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Card entrance animation
export function useCardAnimation(delay = 0) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      gsap.from(ref.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay,
        ease: 'power2.out'
      })
    }
  }, [delay])

  return ref
}

// Stagger list animation
export function useStaggerAnimation() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      const children = ref.current.children
      gsap.from(children, {
        opacity: 0,
        y: 15,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out'
      })
    }
  }, [])

  return ref
}

// Hover scale animation for cards
export function useHoverScale(scale = 1.02) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMouseEnter = () => {
      gsap.to(el, { scale, duration: 0.3, ease: 'power2.out' })
    }

    const handleMouseLeave = () => {
      gsap.to(el, { scale: 1, duration: 0.3, ease: 'power2.out' })
    }

    el.addEventListener('mouseenter', handleMouseEnter)
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      el.removeEventListener('mouseenter', handleMouseEnter)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [scale])

  return ref
}

// Scroll reveal animation
export function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      gsap.from(ref.current, {
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: false,
          markers: false
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power2.out'
      })
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return ref
}

// Badge pulse animation
export function usePulseAnimation() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (ref.current) {
      gsap.to(ref.current, {
        boxShadow: '0 0 20px 0 rgba(31, 98, 254, 0.5)',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
    }

    return () => {
      gsap.killTweensOf(ref.current)
    }
  }, [])

  return ref
}

// Number counter animation
export function useCounterAnimation(target: number, duration = 1.5) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      const obj = { value: 0 }
      gsap.to(obj, {
        value: target,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = Math.floor(obj.value).toString()
          }
        }
      })
    }
  }, [target, duration])

  return ref
}

// Fade in animation
export function useFadeIn(duration = 0.6, delay = 0) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      gsap.from(ref.current, {
        opacity: 0,
        duration,
        delay,
        ease: 'power2.out'
      })
    }
  }, [duration, delay])

  return ref
}

// Slide in from side animation
export function useSlideIn(fromLeft = true, duration = 0.6, delay = 0) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      gsap.from(ref.current, {
        opacity: 0,
        x: fromLeft ? -30 : 30,
        duration,
        delay,
        ease: 'power2.out'
      })
    }
  }, [fromLeft, duration, delay])

  return ref
}
