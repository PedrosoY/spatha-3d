import { useEffect, useState } from 'react'

export function useMovimentoReduzido(): boolean {
  const consulta = '(prefers-reduced-motion: reduce)'
  const [reduzido, setReduzido] = useState(() => window.matchMedia(consulta).matches)
  useEffect(() => {
    const mq = window.matchMedia(consulta)
    const aoMudar = () => setReduzido(mq.matches)
    mq.addEventListener('change', aoMudar)
    return () => mq.removeEventListener('change', aoMudar)
  }, [])
  return reduzido
}
