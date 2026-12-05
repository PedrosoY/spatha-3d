// Otimiza modelos para o carrossel: tira texturas e materiais (o site pinta tudo
// numa cor só), solda vértices, simplifica a malha e comprime com meshopt.
//
// Uso: node scripts/otimizar-modelos.mjs <entrada.glb|.gltf> <saida.glb> [proporcao]
//   proporcao = fração de triângulos a manter (padrão 0.5)
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'
import { dedup, prune, weld, simplify, quantize, meshopt, flatten, join } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'

const [entrada, saida, prop = '0.5'] = process.argv.slice(2)
if (!entrada || !saida) {
  console.error('Uso: node scripts/otimizar-modelos.mjs <entrada> <saida.glb> [proporcao]')
  process.exit(1)
}

await MeshoptEncoder.ready
await MeshoptSimplifier.ready
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.encoder': MeshoptEncoder })

const doc = await io.read(entrada)
const root = doc.getRoot()

// Sem animações, texturas, câmeras, luzes e extensões de material.
root.listAnimations().forEach((a) => a.dispose())
root.listTextures().forEach((t) => t.dispose())
root.listCameras().forEach((c) => c.dispose())
for (const ext of root.listExtensionsUsed()) {
  if (ext.extensionName !== EXTMeshoptCompression.EXTENSION_NAME) ext.dispose()
}
// Um material neutro único; o site troca por um material próprio.
const mat = doc.createMaterial('base').setBaseColorFactor([1, 1, 1, 1])
for (const mesh of root.listMeshes()) {
  for (const prim of mesh.listPrimitives()) {
    prim.setMaterial(mat)
    for (const sem of prim.listSemantics()) {
      if (sem !== 'POSITION' && sem !== 'NORMAL') prim.setAttribute(sem, null)
    }
  }
}

await doc.transform(
  dedup(),
  flatten(),
  join(),
  weld(),
  simplify({ simplifier: MeshoptSimplifier, ratio: Number(prop), error: 0.002 }),
  prune(),
  quantize(),
  meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
)

await io.write(saida, doc)
const tris = root
  .listMeshes()
  .flatMap((m) => m.listPrimitives())
  .reduce((s, p) => s + (p.getIndices()?.getCount() ?? 0) / 3, 0)
console.log(`${saida}: ${Math.round(tris)} triângulos`)
