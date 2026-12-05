import type { ReactNode } from 'react'

type Props = {
  id: string
  numero: string
  rotulo: string
  titulo: string
  children: ReactNode
  escura?: boolean
}

export function Secao({ id, numero, rotulo, titulo, children, escura = false }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={escura ? 'bg-tinta text-osso camadas' : 'border-t border-tinta/15'}
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 lg:grid-cols-[16.5rem_1fr] lg:gap-12 md:px-8 md:py-20">
        <div>
          <p className={`rotulo ${escura ? 'text-cinza' : 'text-tinta/55'}`}>
            <span className="text-filamento">{numero}</span> — {rotulo}
          </p>
          <h2
            id={`${id}-titulo`}
            className="largo mt-3 text-[clamp(1.6rem,6vw,2.4rem)] font-extrabold uppercase leading-[0.95] lg:text-[1.75rem]"
          >
            {titulo}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
