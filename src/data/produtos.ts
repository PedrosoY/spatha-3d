// Catálogo do site. Para trocar, editar ou incluir peças, mexa só aqui.
// O arquivo do modelo fica em public/models (veja o README).

export type Produto = {
  /** Identificador curto, sem espaços. */
  id: string
  nome: string
  /** Uma ou duas frases. */
  descricao: string
  /** Nome do arquivo .glb dentro de public/models. */
  modelo: string
  material: string
  /** Altura da peça impressa, em centímetros. */
  alturaCm: number
  /** Prazo de produção, em dias úteis. */
  prazoDias: number
  /** Em reais. Deixe sem para mostrar "sob consulta". */
  preco?: number
  /** Giro inicial do modelo em radianos [x, y, z], se ele vier deitado ou de costas. */
  rotacao?: [number, number, number]
}

export const produtos: Produto[] = [
  {
    id: 'vaso',
    nome: 'Vaso Duplo',
    descricao: 'Par de vasos com flores de haste fina. Texto de exemplo: troque pela descrição real da peça.',
    modelo: 'vaso.glb',
    material: 'PLA fosco',
    alturaCm: 18,
    prazoDias: 4,
  },
  {
    id: 'caveira',
    nome: 'Caveira de Mesa',
    descricao: 'Peça de estante em tamanho reduzido, com detalhe nos dentes e nas suturas. Texto de exemplo.',
    modelo: 'caveira.glb',
    material: 'PLA fosco',
    alturaCm: 12,
    prazoDias: 3,
  },
  {
    id: 'lanterna',
    nome: 'Poste Miniatura',
    descricao: 'Poste de rua antigo para maquete ou cenário de mesa. Texto de exemplo.',
    modelo: 'lanterna.glb',
    material: 'Resina',
    alturaCm: 15,
    prazoDias: 5,
  },
  {
    id: 'xicara',
    nome: 'Xícara com Pires',
    descricao: 'Objeto decorativo, não vai ao fogo nem à máquina. Texto de exemplo.',
    modelo: 'xicara.glb',
    material: 'PETG',
    alturaCm: 8,
    prazoDias: 3,
  },
  {
    id: 'macaco',
    nome: 'Busto Suzanne',
    descricao: 'O macaco de teste do Blender, em busto de mesa. Texto de exemplo.',
    modelo: 'macaco.glb',
    material: 'PLA fosco',
    alturaCm: 10,
    prazoDias: 2,
  },
  {
    id: 'abacate',
    nome: 'Abacate',
    descricao: 'Peça pequena para chaveiro ou ímã de geladeira. Texto de exemplo.',
    modelo: 'abacate.glb',
    material: 'PLA fosco',
    alturaCm: 6,
    prazoDias: 2,
  },
]
