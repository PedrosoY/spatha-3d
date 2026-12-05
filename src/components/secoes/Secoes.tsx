import { contato } from '../../data/contato'
import { linkInstagram, linkWhatsApp } from '../../lib/links'
import { Secao } from './Secao'

const passos = [
  { titulo: 'Escolha a peça', texto: 'Uma das peças do site ou uma ideia sua. Foto, desenho ou arquivo STL servem.' },
  { titulo: 'Mande mensagem', texto: 'No WhatsApp ou no Instagram, com tamanho e cor que você quer.' },
  { titulo: 'Orçamento e prazo', texto: 'Respondemos com valor e data de entrega. Pagamento por Pix.' },
  { titulo: 'Retire ou receba', texto: 'Entrega na região ou envio pelos Correios. Texto de exemplo.' },
]

const materiais = [
  { nome: 'PLA', uso: 'Decoração, vasos, bustos', acabamento: 'Fosco, linhas de camada leves', prazo: '2–4 dias' },
  { nome: 'PETG', uso: 'Peças que pegam sol ou umidade', acabamento: 'Acetinado, mais resistente', prazo: '3–5 dias' },
  { nome: 'Resina', uso: 'Miniaturas e detalhes finos', acabamento: 'Liso, sem camadas aparentes', prazo: '4–6 dias' },
]

const perguntas = [
  {
    p: 'Posso pedir em outra cor?',
    r: 'Pode. As peças aparecem numa cor só no site, mas a impressão sai na cor de filamento que você escolher. Texto de exemplo.',
  },
  {
    p: 'Vocês imprimem arquivo meu?',
    r: 'Sim. Mande o STL ou o 3MF e a gente confere se dá para imprimir do jeito que está. Texto de exemplo.',
  },
  {
    p: 'Dá para fazer em outro tamanho?',
    r: 'Quase sempre. O preço e o prazo mudam com o tamanho. Texto de exemplo.',
  },
  {
    p: 'As peças vão ao micro-ondas ou à lava-louças?',
    r: 'Não. As peças são decorativas e não servem para alimento quente. Texto de exemplo.',
  },
]

export function ComoFunciona() {
  return (
    <Secao id="pedido" numero="01" rotulo="Pedido" titulo="Como funciona">
      <ol className="divide-y divide-tinta/15 border-y border-tinta/15">
        {passos.map((passo, i) => (
          <li key={passo.titulo} className="grid grid-cols-[3rem_1fr] gap-3 py-5 md:grid-cols-[4rem_14rem_1fr] md:gap-6">
            <span className="largo text-3xl font-black leading-none text-tinta/25" aria-hidden="true">
              {i + 1}
            </span>
            <h3 className="font-semibold">{passo.titulo}</h3>
            <p className="col-start-2 text-[0.95rem] leading-relaxed text-tinta/70 md:col-start-3">{passo.texto}</p>
          </li>
        ))}
      </ol>
    </Secao>
  )
}

export function Materiais() {
  return (
    <Secao id="materiais" numero="02" rotulo="Materiais" titulo="Materiais e prazos">
      {/* Celular: uma ficha por material. Tela larga: tabela. */}
      <ul className="border-t border-tinta md:hidden">
        {materiais.map((m) => (
          <li key={m.nome} className="border-b border-tinta/15 py-4">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="largo text-lg font-extrabold uppercase">{m.nome}</h3>
              <span className="font-mono text-sm">{m.prazo}</span>
            </div>
            <dl className="mt-2 grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-1 text-[0.95rem]">
              <dt className="rotulo pt-1 text-tinta/55">Bom para</dt>
              <dd className="text-tinta/75">{m.uso}</dd>
              <dt className="rotulo pt-1 text-tinta/55">Acabamento</dt>
              <dd className="text-tinta/75">{m.acabamento}</dd>
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left text-[0.95rem]">
          <caption className="sr-only">Materiais disponíveis, uso indicado, acabamento e prazo</caption>
          <thead>
            <tr className="rotulo border-b border-tinta text-tinta/60">
              <th scope="col" className="py-3 pr-4 font-normal">Material</th>
              <th scope="col" className="py-3 pr-4 font-normal">Bom para</th>
              <th scope="col" className="py-3 pr-4 font-normal">Acabamento</th>
              <th scope="col" className="py-3 font-normal">Prazo</th>
            </tr>
          </thead>
          <tbody>
            {materiais.map((m) => (
              <tr key={m.nome} className="border-b border-tinta/15">
                <th scope="row" className="largo py-4 pr-4 font-extrabold uppercase">{m.nome}</th>
                <td className="py-4 pr-4 text-tinta/75">{m.uso}</td>
                <td className="py-4 pr-4 text-tinta/75">{m.acabamento}</td>
                <td className="py-4 font-mono text-sm">{m.prazo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-5 max-w-xl text-sm leading-relaxed text-tinta/60">
        Prazos em dias úteis, contados depois da confirmação do pedido. Pedidos maiores ou sob medida têm prazo combinado
        na conversa.
      </p>
    </Secao>
  )
}

export function Regiao() {
  return (
    <Secao id="regiao" numero="03" rotulo="Entrega" titulo="Região atendida">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="rotulo text-tinta/55">Base</p>
          <p className="largo mt-2 text-2xl font-extrabold">{contato.cidade}</p>
          <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-tinta/70">
            Entrega em mãos ou ponto de retirada combinado. {contato.envio}
          </p>
        </div>
        <div>
          <p className="rotulo text-tinta/55">Entregamos em</p>
          <ul className="mt-2 border-t border-tinta/15">
            {contato.regioes.map((r) => (
              <li key={r} className="border-b border-tinta/15 py-3">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Secao>
  )
}

export function SobMedida() {
  return (
    <section aria-labelledby="sob-medida-titulo" className="bg-filamento text-tinta">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8 md:py-16">
        <div>
          <h2 id="sob-medida-titulo" className="largo text-[clamp(1.6rem,6vw,2.8rem)] font-black uppercase leading-[0.95]">
            Tem uma peça em mente?
          </h2>
          <p className="mt-3 max-w-md leading-relaxed">
            Manda a foto, o desenho ou o arquivo. A gente responde com o que dá para fazer, quanto custa e quando fica
            pronto.
          </p>
        </div>
        <a
          href={linkWhatsApp('Olá! Queria um orçamento de uma peça sob medida.')}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 whitespace-nowrap self-start bg-tinta px-6 py-4 text-sm font-semibold text-osso transition-colors hover:bg-grafite md:self-auto"
        >
          Pedir orçamento
        </a>
      </div>
    </section>
  )
}

export function Perguntas() {
  return (
    <Secao id="perguntas" numero="04" rotulo="Dúvidas" titulo="Perguntas frequentes">
      <div className="border-t border-tinta/15">
        {perguntas.map((q) => (
          <details key={q.p} className="group border-b border-tinta/15">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
              {q.p}
              <span aria-hidden="true" className="font-mono text-lg text-filamento transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-xl pb-5 text-[0.95rem] leading-relaxed text-tinta/70">{q.r}</p>
          </details>
        ))}
      </div>
    </Secao>
  )
}

export function Contato() {
  return (
    <Secao id="contato" numero="05" rotulo="Contato" titulo="Fale com a gente" escura>
      <div className="grid gap-10 md:grid-cols-2 md:items-end">
        <div>
          <p className="rotulo text-cinza">Instagram</p>
          <a
            href={linkInstagram}
            target="_blank"
            rel="noopener noreferrer"
            className="largo mt-2 inline-block text-[clamp(2rem,10vw,3.6rem)] font-black leading-none underline decoration-osso/20 decoration-2 underline-offset-8 hover:decoration-filamento"
          >
            @{contato.instagram}
          </a>
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-osso/70">
            Peças novas e bastidores da impressão saem primeiro por lá.
          </p>
        </div>
        <div className="md:justify-self-end">
          <a
            href={linkWhatsApp('Olá! Vim pelo site da _spatha.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 whitespace-nowrap bg-filamento px-6 py-4 font-semibold text-tinta transition-colors hover:bg-osso"
          >
            <IconeWhatsApp />
            Chamar no WhatsApp
          </a>
          <p className="rotulo mt-3 text-cinza">Resposta em horário comercial</p>
        </div>
      </div>
    </Secao>
  )
}

export function Rodape() {
  return (
    <footer className="bg-tinta text-cinza">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-osso/10 px-5 py-6 text-xs md:flex-row md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} _spatha · impressão 3D</p>
        <p>
          Modelos 3D de demonstração com licença CC0. <a href="https://github.com/PedrosoY/spatha-3d/blob/main/CREDITS.md" className="underline hover:text-osso">Créditos</a>
        </p>
      </div>
    </footer>
  )
}

function IconeWhatsApp() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
    </svg>
  )
}
