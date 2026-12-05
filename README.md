# _spatha · vitrine de impressões 3D

Site de vendas de uma loja de impressão 3D. No topo, um carrossel de peças em 3D numa cor só;
abaixo, como funciona o pedido, materiais e prazos, região atendida, dúvidas e contato.

No ar: https://pedrosoy.github.io/spatha-3d/

Vite + React + TypeScript, three.js com @react-three/fiber e drei, Tailwind CSS v4.
Não tem banco de dados: o catálogo é um arquivo TypeScript.

## Rodar

```bash
npm install
npm run dev       # http://localhost:5173/spatha-3d/
npm run build     # gera dist/
npm run preview   # serve o dist/
```

## Antes de divulgar: trocar os dados marcados

Em `src/data/contato.ts`:

- `whatsapp`: número só com dígitos, com DDI e DDD (ex.: `5551999998888`).
- `cidade` e `regioes`: cidade-base e lugares onde entrega.

Os textos das seções (passos do pedido, materiais, perguntas) ficam em
`src/components/secoes/Secoes.tsx`. As descrições das peças marcadas como "Texto de exemplo"
ficam em `src/data/produtos.ts`.

## Trocar ou incluir uma peça

1. Coloque o arquivo `.glb` em `public/models/` (de preferência otimizado, veja abaixo).
2. Acrescente um item em `src/data/produtos.ts`:

```ts
{
  id: 'dragao',
  nome: 'Dragão Articulado',
  descricao: 'Uma ou duas frases sobre a peça.',
  modelo: 'dragao.glb',      // nome do arquivo em public/models
  material: 'PLA silk',
  alturaCm: 20,
  prazoDias: 5,
  preco: 89.9,               // opcional; sem ele aparece "Sob consulta"
  rotacao: [-Math.PI / 2, 0, 0], // opcional, se o modelo vier deitado
}
```

A ordem do array é a ordem do carrossel. Não precisa ajustar escala: o site encaixa cada modelo
no mesmo tamanho e pinta todos com a mesma cor (definida em `src/components/carrossel/Cena.tsx`,
constantes `COR_ATIVA` e `COR_LATERAL`).

## Otimizar um modelo

Arquivos tirados direto do fatiador ou de bancos de modelos costumam ter vários MB. O script tira
texturas e materiais (que o site não usa), simplifica a malha e comprime com meshopt:

```bash
npm run otimizar-modelo -- caminho/original.glb public/models/dragao.glb 0.5
```

O último número é a fração de triângulos que fica (0.5 = metade). Tente manter cada arquivo abaixo
de ~200 kB. STL precisa ser convertido para GLB antes (o Blender exporta direto).

## Como o carrossel funciona

- Um único `<Canvas>`; as peças ficam lado a lado e a ativa no centro, maior e girando.
- Arraste a peça do centro (mouse ou dedo) para girá-la e ver todos os lados; ao soltar ela
  segue no embalo e volta a girar sozinha depois de alguns segundos.
- Clique ou toque numa peça lateral para trazê-la ao centro. Também dá para deslizar o dedo,
  usar os botões de seta ou, com o carrossel em foco, as setas do teclado (Home/End vão às pontas).
- Cada modelo só baixa quando chega perto da área visível; enquanto isso aparece um sólido em
  arame. Se o arquivo falhar, o sólido fica no lugar e o resto continua funcionando.
- O three.js carrega depois do texto da página, a resolução é limitada (`dpr` até 1,75) e a
  animação para quando o carrossel sai da tela. Com "reduzir movimento" ligado no sistema, as
  peças não giram e as trocas são instantâneas.

## Publicação

O workflow `.github/workflows/deploy.yml` gera o site e publica no GitHub Pages a cada push na
`main`. O caminho base está em `vite.config.ts` (`base: '/spatha-3d/'`); num domínio próprio,
troque para `'/'`.

## Créditos

Modelos de demonstração CC0; origem e autoria em [CREDITS.md](CREDITS.md).
