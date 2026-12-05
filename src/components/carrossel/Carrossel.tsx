import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { produtos } from '../../data/produtos'
import { formatarPreco, linkWhatsApp } from '../../lib/links'
import { useMovimentoReduzido } from '../../hooks/useMovimentoReduzido'
import { useNaTela } from '../../hooks/useNaTela'

// O three.js só baixa depois do texto da página.
const Cena = lazy(() => import('./Cena'))

const dois = (n: number) => String(n).padStart(2, '0')

export function Carrossel() {
  const total = produtos.length
  const [ativo, setAtivo] = useState(0)
  const palco = useRef<HTMLDivElement>(null)
  const indice = useRef<HTMLOListElement>(null)
  const arrastou = useRef(false)
  const girando = useRef(false)
  const inicio = useRef<{ x: number; y: number } | null>(null)
  const reduzido = useMovimentoReduzido()
  const naTela = useNaTela(palco)

  const ir = useCallback((i: number) => setAtivo(((i % total) + total) % total), [total])
  const produto = produtos[ativo]

  // Mantém o nome ativo à vista na lista de baixo, sem rolar a página.
  useEffect(() => {
    const lista = indice.current
    const botao = lista?.querySelectorAll('button')[ativo]
    if (!lista || !botao) return
    lista.scrollTo({
      left: botao.offsetLeft - lista.clientWidth / 2 + botao.clientWidth / 2,
      behavior: reduzido ? 'auto' : 'smooth',
    })
  }, [ativo, reduzido])

  const aoTeclar = (e: KeyboardEvent) => {
    const acoes: Record<string, () => void> = {
      ArrowRight: () => ir(ativo + 1),
      ArrowLeft: () => ir(ativo - 1),
      Home: () => ir(0),
      End: () => ir(total - 1),
    }
    const acao = acoes[e.key]
    if (acao) {
      e.preventDefault()
      acao()
    }
  }

  // Deslizar o dedo para os lados troca de peça.
  const aoApertar = (e: PointerEvent) => {
    inicio.current = { x: e.clientX, y: e.clientY }
    arrastou.current = false
  }
  const aoMover = (e: PointerEvent) => {
    if (!inicio.current) return
    if (Math.abs(e.clientX - inicio.current.x) > 10) arrastou.current = true
  }
  const aoSoltar = (e: PointerEvent) => {
    const i = inicio.current
    inicio.current = null
    if (!i || girando.current) return
    const dx = e.clientX - i.x
    const dy = e.clientY - i.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) ir(ativo + (dx < 0 ? 1 : -1))
  }

  return (
    <section
      id="pecas"
      aria-roledescription="carrossel"
      aria-label="Peças em destaque"
      className="relative bg-tinta text-osso camadas"
    >
      <div
        ref={palco}
        role="group"
        tabIndex={0}
        onKeyDown={aoTeclar}
        onPointerDown={aoApertar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerCancel={() => (inicio.current = null)}
        aria-label={`Visualização 3D. Use as setas do teclado para trocar de peça; arraste a peça do centro para girá-la. Peça ${ativo + 1} de ${total}: ${produto.nome}.`}
        className="relative h-[54svh] min-h-[300px] max-h-[640px] w-full touch-pan-y select-none outline-offset-[-4px] md:h-[62svh] [@media(max-height:520px)]:h-[calc(100svh-5.5rem)] [@media(max-height:520px)]:min-h-[220px]"
      >
        <ErroWebGL>
          <Suspense fallback={<Carregando />}>
            <Cena
              produtos={produtos}
              ativo={ativo}
              aoEscolher={ir}
              arrastou={arrastou}
              girando={girando}
              reduzido={reduzido}
              rodando={naTela}
            />
          </Suspense>
        </ErroWebGL>

        <div className="pointer-events-none absolute inset-x-0 bottom-3 mx-auto flex max-w-6xl items-center justify-between px-3 md:px-8">
          <Seta direcao="anterior" aoClicar={() => ir(ativo - 1)} />
          <div className="text-center" aria-hidden="true">
            <p className="rotulo text-cinza">
              <span className="text-osso">{dois(ativo + 1)}</span> / {dois(total)}
            </p>
            <p className="rotulo mt-1 text-[0.6rem] text-cinza/70">Arraste a peça para girar</p>
          </div>
          <Seta direcao="proxima" aoClicar={() => ir(ativo + 1)} />
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Peça {ativo + 1} de {total}: {produto.nome}
      </p>

      <div className="mx-auto max-w-6xl px-5 pb-10 pt-6 md:px-8 md:pb-14">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-12">
          <div>
            <h2 className="largo text-[clamp(2rem,9vw,4.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.01em]">
              {produto.nome}
            </h2>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-osso/75">{produto.descricao}</p>
          </div>
          <div>
            <dl className="grid grid-cols-3 border-y border-osso/15 font-mono text-sm">
              <Ficha rotulo="Material" valor={produto.material} />
              <Ficha rotulo="Altura" valor={`${produto.alturaCm} cm`} />
              <Ficha rotulo="Prazo" valor={`${produto.prazoDias} dias úteis`} />
            </dl>
            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="font-mono text-sm text-osso/70">{formatarPreco(produto.preco)}</p>
              <a
                href={linkWhatsApp(`Olá! Tenho interesse na peça "${produto.nome}" que vi no site.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap bg-filamento px-5 py-3 text-sm font-semibold text-tinta transition-colors hover:bg-osso"
              >
                Pedir esta peça
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <ol
          ref={indice}
          aria-label="Todas as peças"
          className="sem-barra -mx-5 mt-9 flex snap-x gap-1 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0"
        >
          {produtos.map((p, i) => (
            <li key={p.id} className="snap-start">
              <button
                type="button"
                onClick={() => ir(i)}
                aria-current={i === ativo ? 'true' : undefined}
                className={`whitespace-nowrap border-t-2 px-1 pb-1 pt-2 pr-4 text-left text-sm transition-colors ${
                  i === ativo ? 'border-filamento text-osso' : 'border-osso/15 text-cinza hover:text-osso'
                }`}
              >
                <span className="rotulo mr-2">{dois(i + 1)}</span>
                {p.nome}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Ficha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="border-r border-osso/15 py-3 pr-2 last:border-r-0 [&:not(:first-child)]:pl-3">
      <dt className="rotulo text-cinza">{rotulo}</dt>
      <dd className="mt-1 text-[0.8rem] leading-snug text-osso">{valor}</dd>
    </div>
  )
}

function Seta({ direcao, aoClicar }: { direcao: 'anterior' | 'proxima'; aoClicar: () => void }) {
  const anterior = direcao === 'anterior'
  return (
    <button
      type="button"
      onClick={aoClicar}
      onPointerDown={(e) => e.stopPropagation()}
      aria-label={anterior ? 'Peça anterior' : 'Próxima peça'}
      className="pointer-events-auto grid size-11 place-items-center border border-osso/25 text-osso transition-colors hover:border-filamento hover:text-filamento"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className={anterior ? 'rotate-180' : ''}>
        <path d="M2 9h13M10 4l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </button>
  )
}

function Carregando() {
  return (
    <div className="grid h-full place-items-center">
      <p className="rotulo animate-pulse text-cinza">Carregando peças…</p>
    </div>
  )
}

/** Sem WebGL, mostra só o aviso; o resto da página continua funcionando. */
class ErroWebGL extends Component<{ children: ReactNode }, { erro: boolean }> {
  state = { erro: false }
  static getDerivedStateFromError() {
    return { erro: true }
  }
  render() {
    if (!this.state.erro) return this.props.children
    return (
      <div className="grid h-full place-items-center px-8 text-center">
        <p className="rotulo text-cinza">Seu navegador não abriu a visualização 3D. A lista de peças está logo abaixo.</p>
      </div>
    )
  }
}
