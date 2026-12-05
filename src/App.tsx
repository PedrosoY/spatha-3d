import { Cabecalho } from './components/Cabecalho'
import { Carrossel } from './components/carrossel/Carrossel'
import { ComoFunciona, Contato, Materiais, Perguntas, Regiao, Rodape, SobMedida } from './components/secoes/Secoes'

export default function App() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-osso focus:px-3 focus:py-2 focus:text-tinta">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Carrossel />
        <ComoFunciona />
        <Materiais />
        <Regiao />
        <SobMedida />
        <Perguntas />
        <Contato />
      </main>
      <Rodape />
    </>
  )
}
