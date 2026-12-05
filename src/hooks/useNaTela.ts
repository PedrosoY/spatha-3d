import { useEffect, useState, type RefObject } from 'react'

/** Diz se o elemento está visível, para pausar o 3D quando sai da tela. */
export function useNaTela(ref: RefObject<Element | null>): boolean {
  const [naTela, setNaTela] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), { rootMargin: '80px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref])
  return naTela
}
