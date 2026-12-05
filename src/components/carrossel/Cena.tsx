import { Component, Suspense, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { Box3, Color, Group, MathUtils, Mesh, MeshStandardMaterial, Vector3 } from 'three'
import type { Produto } from '../../data/produtos'
import { urlModelo } from '../../lib/links'

// A cor única das peças. Laterais ficam um pouco mais escuras.
const COR_ATIVA = new Color('#ece6db')
const COR_LATERAL = new Color('#8f897f')
const COR_MARCADOR = '#5a554d'

type Props = {
  produtos: Produto[]
  ativo: number
  aoEscolher: (indice: number) => void
  /** Fica true quando o usuário arrastou o dedo, para não contar como clique. */
  arrastou: RefObject<boolean>
  /** Fica true enquanto o usuário gira a peça do centro (aí o arrasto não troca de peça). */
  girando: RefObject<boolean>
  reduzido: boolean
  rodando: boolean
}

export default function Cena({ produtos, ativo, aoEscolher, arrastou, girando, reduzido, rodando }: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={rodando ? 'always' : 'never'}
      camera={{ position: [0, 0, 6], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      aria-hidden="true"
    >
      <hemisphereLight args={['#fff8ee', '#2a2622', 0.9]} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} />
      <directionalLight position={[-4, 1.5, -3]} intensity={1.1} color="#ffe2cf" />
      {produtos.map((p, i) => (
        <Item
          key={p.id}
          produto={p}
          indice={i}
          ativo={ativo}
          total={produtos.length}
          aoEscolher={aoEscolher}
          arrastou={arrastou}
          girando={girando}
          reduzido={reduzido}
        />
      ))}
    </Canvas>
  )
}

type ItemProps = {
  produto: Produto
  indice: number
  ativo: number
  total: number
  aoEscolher: (i: number) => void
  arrastou: RefObject<boolean>
  girando: RefObject<boolean>
  reduzido: boolean
}

/** Distância circular até o item ativo: -2, -1, 0, 1, 2... */
function deslocamento(indice: number, ativo: number, total: number) {
  let d = (((indice - ativo) % total) + total) % total
  if (d > total / 2) d -= total
  return d
}

function Item({ produto, indice, ativo, total, aoEscolher, arrastou, girando, reduzido }: ItemProps) {
  const grupo = useRef<Group>(null)
  const giro = useRef<Group>(null)
  const { viewport, gl } = useThree()
  // Giro manual da peça do centro: posição do último toque, embalo e pausa do giro automático.
  const toque = useRef<{ x: number; y: number } | null>(null)
  const embalo = useRef(0)
  const pausaAte = useRef(0)

  const desl = deslocamento(indice, ativo, total)
  const dist = Math.abs(desl)
  // Celular: 3 peças à vista. Tela larga: 5.
  const lados = viewport.width > 7 ? 2 : 1
  const visivel = dist <= lados
  const passo = Math.min(viewport.width * 0.36, 2.7)
  const tamanho = Math.min(viewport.height * 0.6, viewport.width * 0.42)
  const alvoEscala = !visivel ? 0 : dist === 0 ? tamanho : tamanho * (dist === 1 ? 0.5 : 0.36)

  // Carrega o modelo quando ele chega perto da área visível e não descarrega mais.
  const [carregar, setCarregar] = useState(dist <= lados + 1)
  if (!carregar && dist <= lados + 1) setCarregar(true)

  const material = useMemo(
    () => new MeshStandardMaterial({ color: COR_LATERAL.clone(), roughness: 0.62, metalness: 0.05 }),
    [],
  )

  useFrame((_, dt) => {
    const g = grupo.current
    const r = giro.current
    if (!g || !r) return
    const k = reduzido ? 1e3 : 7
    const escalaAtual = g.scale.x
    // Peça escondida pula direto para o lugar novo, sem cruzar a tela.
    if (escalaAtual < 0.01) {
      g.position.x = desl * passo
      g.position.z = -dist * 1.1
    } else if (visivel) {
      g.position.x = MathUtils.damp(g.position.x, desl * passo, k, dt)
      g.position.z = MathUtils.damp(g.position.z, -dist * 1.1, k, dt)
    }
    const s = MathUtils.damp(escalaAtual, alvoEscala, k, dt)
    g.scale.setScalar(s < 0.005 && alvoEscala === 0 ? 0 : s)
    g.visible = g.scale.x > 0

    if (dist === 0) {
      if (!toque.current) {
        r.rotation.y += embalo.current
        embalo.current *= Math.exp(-4 * dt)
        if (!reduzido && performance.now() > pausaAte.current) r.rotation.y += dt * 0.45
      }
    } else {
      embalo.current = 0
      r.rotation.y = MathUtils.damp(r.rotation.y, desl * -0.5, 4, dt)
      r.rotation.x = MathUtils.damp(r.rotation.x, 0, 4, dt)
    }

    material.color.lerp(dist === 0 ? COR_ATIVA : COR_LATERAL, 1 - Math.exp(-6 * dt))
  })

  const aoClicar = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (arrastou.current || desl === 0 || !visivel) return
    aoEscolher(indice)
  }

  // Arrastar a peça do centro gira o modelo em vez de trocar de peça.
  const aoApertar = (e: ThreeEvent<PointerEvent>) => {
    if (desl !== 0) return
    e.stopPropagation()
    girando.current = true
    toque.current = { x: e.clientX, y: e.clientY }
    embalo.current = 0
    gl.domElement.style.cursor = 'grabbing'
    const mover = (ev: PointerEvent) => {
      const t = toque.current
      const r = giro.current
      if (!t || !r) return
      const dx = (ev.clientX - t.x) * 0.012
      const dy = (ev.clientY - t.y) * 0.008
      r.rotation.y += dx
      r.rotation.x = MathUtils.clamp(r.rotation.x + dy, -1, 1)
      embalo.current = dx
      toque.current = { x: ev.clientX, y: ev.clientY }
    }
    const soltar = () => {
      toque.current = null
      girando.current = false
      pausaAte.current = performance.now() + 2500
      gl.domElement.style.cursor = 'grab'
      window.removeEventListener('pointermove', mover)
      window.removeEventListener('pointerup', soltar)
      window.removeEventListener('pointercancel', soltar)
    }
    window.addEventListener('pointermove', mover)
    window.addEventListener('pointerup', soltar)
    window.addEventListener('pointercancel', soltar)
  }

  return (
    <group
      ref={grupo}
      scale={0}
      onClick={aoClicar}
      onPointerDown={aoApertar}
      onPointerOver={() => visivel && (gl.domElement.style.cursor = desl === 0 ? 'grab' : 'pointer')}
      onPointerOut={() => !toque.current && (gl.domElement.style.cursor = '')}
    >
      {/* Área de toque maior que a peça, para acertar as laterais no celular. */}
      <mesh>
        <boxGeometry args={[1.1, 1.1, 1.1]} />
        <meshBasicMaterial visible={false} />
      </mesh>
      <group ref={giro}>
        <group rotation={produto.rotacao ?? [0, 0, 0]}>
          {carregar && (
            <ErroModelo reserva={<Marcador />}>
              <Suspense fallback={<Marcador girar />}>
                <Modelo url={urlModelo(produto.modelo)} material={material} />
              </Suspense>
            </ErroModelo>
          )}
        </group>
      </group>
    </group>
  )
}

/** Carrega o GLB, pinta com o material único e encaixa num cubo de lado 1. */
function Modelo({ url, material }: { url: string; material: MeshStandardMaterial }) {
  const { scene } = useGLTF(url)
  const objeto = useMemo(() => {
    const copia = scene.clone(true)
    copia.traverse((o) => {
      if ((o as Mesh).isMesh) (o as Mesh).material = material
    })
    copia.updateMatrixWorld(true)
    const caixa = new Box3().setFromObject(copia)
    const tam = caixa.getSize(new Vector3())
    const centro = caixa.getCenter(new Vector3())
    copia.position.sub(centro)
    const g = new Group()
    g.add(copia)
    g.scale.setScalar(1 / Math.max(tam.x, tam.y, tam.z))
    return g
  }, [scene, material])
  return <primitive object={objeto} />
}

/** Enquanto o modelo carrega (ou se falhar): um sólido em arame no lugar. */
function Marcador({ girar = false }: { girar?: boolean }) {
  const ref = useRef<Mesh>(null)
  useFrame((_, dt) => {
    if (girar && ref.current) ref.current.rotation.y += dt
  })
  return (
    <mesh ref={ref} scale={0.42}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color={COR_MARCADOR} wireframe />
    </mesh>
  )
}

class ErroModelo extends Component<{ reserva: ReactNode; children: ReactNode }, { erro: boolean }> {
  state = { erro: false }
  static getDerivedStateFromError() {
    return { erro: true }
  }
  componentDidCatch(erro: unknown) {
    console.error('Falha ao carregar modelo 3D:', erro)
  }
  render() {
    return this.state.erro ? this.props.reserva : this.props.children
  }
}
