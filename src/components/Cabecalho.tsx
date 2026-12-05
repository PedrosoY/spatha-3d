const links = [
  { href: '#pedido', texto: 'Pedido' },
  { href: '#materiais', texto: 'Materiais' },
  { href: '#regiao', texto: 'Entrega' },
  { href: '#contato', texto: 'Contato' },
]

export function Cabecalho() {
  return (
    <header className="bg-tinta text-osso">
      <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-4 px-5 pb-2 pt-5 md:px-8 md:pt-7 [@media(max-height:520px)]:pt-3">
        <a href="#" className="largo text-xl font-black tracking-tight md:text-2xl" aria-label="_spatha, início">
          _spatha
        </a>
        <nav aria-label="Seções">
          <ul className="flex gap-4 text-sm text-osso/70 md:gap-7">
            {links.map((l, i) => (
              <li key={l.href} className={i === 1 || i === 2 ? 'hidden sm:block' : ''}>
                <a href={l.href} className="hover:text-filamento">
                  {l.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-5 md:px-8 [@media(max-height:520px)]:sr-only">
        <h1 className="rotulo text-cinza">Impressão 3D sob encomenda<span className="hidden sm:inline"> · camadas de 0,2 mm</span></h1>
      </div>
    </header>
  )
}
