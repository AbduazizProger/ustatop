import { Html, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { catalog } from './catalog'
import { FurnitureModel } from './Furniture'
import { footprint } from './layout'
import { wallGeom, WALLS } from './geometry'
import { usePlanner, useLook } from './store'
import type { Palette } from './styles'
import { makeFloorTexture } from './textures'
import type { Opening, PlacedItem, RoomSpec, WallId } from './types'
import { useUi } from './ui'

/* ---------- walls ---------- */

function Wall({ room, wall, color, pal }: { room: RoomSpec; wall: WallId; color: string; pal: Palette }) {
  const g = wallGeom(room, wall)
  const L = g.length, H = room.h
  const ops = room.openings.filter((o) => o.wall === wall)
  const geometry = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0); s.lineTo(L, 0); s.lineTo(L, H); s.lineTo(0, H); s.closePath()
    for (const o of ops) {
      const x0 = o.offset - o.width / 2, x1 = o.offset + o.width / 2
      const y0 = o.type === 'door' ? 0.002 : o.sill, y1 = o.type === 'door' ? o.height : o.sill + o.height
      const hole = new THREE.Path()
      hole.moveTo(x0, y0); hole.lineTo(x0, y1); hole.lineTo(x1, y1); hole.lineTo(x1, y0); hole.closePath()
      s.holes.push(hole)
    }
    return new THREE.ShapeGeometry(s)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [L, H, JSON.stringify(ops)])
  useEffect(() => () => geometry.dispose(), [geometry])

  // skirting board segments, skipping doors
  const segs = useMemo(() => {
    const gaps = ops.filter((o) => o.type === 'door').map((o) => [o.offset - o.width / 2, o.offset + o.width / 2]).sort((a, b) => a[0] - b[0])
    const out: [number, number][] = []
    let cur = 0
    for (const [a, b] of gaps) { if (a > cur) out.push([cur, a]); cur = b }
    if (cur < L) out.push([cur, L])
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [L, JSON.stringify(ops)])

  return (
    <group position={[g.origin[0], 0, g.origin[1]]} rotation={[0, g.rot, 0]}>
      <mesh geometry={geometry} receiveShadow raycast={() => null}>
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>
      {segs.map(([a, b], i) => (
        <mesh key={i} position={[(a + b) / 2, 0.045, 0.012]} receiveShadow raycast={() => null}>
          <boxGeometry args={[b - a, 0.09, 0.024]} />
          <meshStandardMaterial color={pal.light} roughness={0.6} />
        </mesh>
      ))}
      {/* top edge: keeps the cut-away walls readable */}
      <mesh position={[L / 2, H + 0.02, -0.04]} raycast={() => null}>
        <boxGeometry args={[L + 0.16, 0.04, 0.08]} />
        <meshStandardMaterial color="#59606D" roughness={0.8} />
      </mesh>
      {ops.map((o) => <OpeningMesh key={o.id} o={o} pal={pal} />)}
    </group>
  )
}

function OpeningMesh({ o, pal }: { o: Opening; pal: Palette }) {
  const t = 0.05
  if (o.type === 'door') {
    const { width: w, height: h } = o
    return (
      <group position={[o.offset, 0, 0.02]}>
        <mesh position={[0, h / 2, 0.02]} castShadow raycast={() => null}>
          <boxGeometry args={[w - 0.04, h - 0.04, 0.04]} />
          <meshStandardMaterial color={pal.wood} roughness={0.6} />
        </mesh>
        <mesh position={[w / 2 - 0.1, 1.0, 0.07]} raycast={() => null}>
          <boxGeometry args={[0.12, 0.025, 0.04]} />
          <meshStandardMaterial color="#b8bcc2" metalness={0.8} roughness={0.3} />
        </mesh>
        {[[-w / 2 + t / 2, h / 2, t, h], [w / 2 - t / 2, h / 2, t, h], [0, h - t / 2, w, t]].map(([x, y, bw, bh], i) => (
          <mesh key={i} position={[x, y, 0.03]} raycast={() => null}><boxGeometry args={[bw, bh, 0.08]} /><meshStandardMaterial color={pal.light} roughness={0.6} /></mesh>
        ))}
      </group>
    )
  }
  const { width: w, height: h, sill } = o
  return (
    <group position={[o.offset, sill, 0.02]}>
      <mesh position={[0, h / 2, 0]} raycast={() => null}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial color="#cfe8f5" transparent opacity={0.28} roughness={0.05} metalness={0.2} depthWrite={false} />
      </mesh>
      {[[-w / 2 + t / 2, h / 2, t, h], [w / 2 - t / 2, h / 2, t, h], [0, h - t / 2, w, t], [0, t / 2, w, t], [0, h / 2, 0.03, h]].map(([x, y, bw, bh], i) => (
        <mesh key={i} position={[x, y, 0.02]} raycast={() => null}><boxGeometry args={[bw, bh, 0.07]} /><meshStandardMaterial color="#F6F6F4" roughness={0.5} /></mesh>
      ))}
      <mesh position={[0, -0.02, 0.09]} raycast={() => null}>
        <boxGeometry args={[w + 0.12, 0.04, 0.2]} />
        <meshStandardMaterial color="#F6F6F4" roughness={0.5} />
      </mesh>
    </group>
  )
}

/* ---------- floor ---------- */

function Floor({ room, floorType, color }: { room: RoomSpec; floorType: Parameters<typeof makeFloorTexture>[0]; color: string }) {
  const tex = useMemo(() => makeFloorTexture(floorType, color, room.w, room.d), [floorType, color, room.w, room.d])
  useEffect(() => () => tex.dispose(), [tex])
  const drag = useDrag()
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow onPointerMove={drag.move} onClick={() => useUi.getState().select(null)}>
        <planeGeometry args={[room.w, room.d]} />
        <meshStandardMaterial map={tex} roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.103, 0]} raycast={() => null}>
        <boxGeometry args={[room.w + 0.24, 0.2, room.d + 0.24]} />
        <meshStandardMaterial color="#2B2F36" roughness={0.9} />
      </mesh>
    </group>
  )
}

/* ---------- dragging ---------- */

const dragState: { id: string | null; dx: number; dz: number } = { id: null, dx: 0, dz: 0 }

function useDrag() {
  const move = (e: ThreeEvent<PointerEvent>) => {
    if (!dragState.id) return
    const { room, updateItem, items } = usePlanner.getState()
    const it = items.find((i) => i.id === dragState.id)
    if (!it) return
    let x = Math.round((e.point.x - dragState.dx) / 0.05) * 0.05
    let z = Math.round((e.point.z - dragState.dz) / 0.05) * 0.05
    // snap flush to walls
    const r = footprint(it.kind, x, z, it.rot)
    if (Math.abs(r.x0 + room.w / 2) < 0.12) x += -room.w / 2 - r.x0
    if (Math.abs(r.x1 - room.w / 2) < 0.12) x += room.w / 2 - r.x1
    if (Math.abs(r.z0 + room.d / 2) < 0.12) z += -room.d / 2 - r.z0
    if (Math.abs(r.z1 - room.d / 2) < 0.12) z += room.d / 2 - r.z1
    updateItem(it.id, { x, z })
  }
  return { move }
}

function Item({ item, pal }: { item: PlacedItem; pal: Palette }) {
  const e = catalog[item.kind]
  const selected = useUi((s) => s.selectedId === item.id)
  const [w, h, d] = e.size
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.04, h + 0.04, d + 0.04)), [w, h, d])
  return (
    <group
      position={[item.x, e.elev ?? 0, item.z]}
      rotation={[0, item.rot, 0]}
      onPointerDown={(ev) => {
        ev.stopPropagation()
        useUi.getState().select(item.id)
        if (e.elev) return
        dragState.id = item.id
        dragState.dx = ev.point.x - item.x
        dragState.dz = ev.point.z - item.z
        useUi.getState().setDragging(true)
      }}
      onPointerOver={(ev) => { ev.stopPropagation(); document.body.style.cursor = e.elev ? 'pointer' : 'grab' }}
      onPointerOut={() => { document.body.style.cursor = '' }}
    >
      <FurnitureModel kind={item.kind} pal={pal} main={item.color} />
      {selected && (
        <group position={[0, h / 2, 0]}>
          <lineSegments geometry={edges} raycast={() => null}>
            <lineBasicMaterial color="#F7B514" />
          </lineSegments>
          <mesh raycast={() => null}>
            <boxGeometry args={[w + 0.04, h + 0.04, d + 0.04]} />
            <meshBasicMaterial color="#F7B514" transparent opacity={0.16} depthWrite={false} />
          </mesh>
        </group>
      )}
    </group>
  )
}

/* ---------- camera ---------- */

function CameraRig({ controls }: { controls: React.RefObject<OrbitControlsImpl> }) {
  const { camera, size } = useThree()
  const room = usePlanner((s) => s.room)
  const view = useUi((s) => s.view)
  const nonce = useUi((s) => s.viewNonce)
  const goal = useRef({ pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 45, t: 0 })

  useEffect(() => {
    const { w, d, h } = room
    const span = Math.max(w, d)
    const g = goal.current
    if (view === 'iso') {
      const aspect = size.width / Math.max(1, size.height)
      const dist = (span * 0.95 + 2.8) * (aspect < 1.3 ? 1.3 / Math.max(0.55, aspect) * 0.8 : 1)
      g.pos.set(dist * 0.62, dist * 0.78, dist * 0.78)
      g.target.set(0, h * 0.25, 0)
      g.fov = 42
    } else if (view === 'top') {
      const aspect = size.width / Math.max(1, size.height)
      const t = Math.tan(THREE.MathUtils.degToRad(40) / 2)
      const hh = h + Math.max((d + 1.0) / (2 * t), (w + 1.0) / (2 * t * aspect))
      g.pos.set(0, hh, 0.001)
      g.target.set(0, 0, 0)
      g.fov = 40
    } else {
      g.pos.set(w / 2 - 0.35, h * 0.6, d / 2 - 0.35)
      g.target.set(-w * 0.2, 1.0, -d * 0.2)
      g.fov = 72
    }
    g.t = 0
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, nonce, room.w, room.d, room.h, size.width, size.height])

  useFrame((_, dt) => {
    const g = goal.current
    if (g.t >= 1) return
    g.t = Math.min(1, g.t + dt * 2.2)
    const k = 1 - Math.pow(1 - Math.min(1, dt * 7), 2)
    camera.position.lerp(g.pos, k)
    const pc = camera as THREE.PerspectiveCamera
    pc.fov += (g.fov - pc.fov) * k
    pc.updateProjectionMatrix()
    const c = controls.current
    if (c) { c.target.lerp(g.target, k); c.update() }
    if (g.t >= 1) { camera.position.copy(g.pos); if (c) { c.target.copy(g.target); c.update() } }
  })
  return null
}

/* ---------- labels ---------- */

const fmt = (n: number) => n.toFixed(1).replace('.', ',') + ' m'
function Dimensions({ room }: { room: RoomSpec }) {
  const tag = (txt: string, pos: [number, number, number]) => (
    <Html position={pos} center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
      <div className="whitespace-nowrap rounded-md bg-ink-900/85 px-1.5 py-0.5 text-[11px] font-semibold text-white">{txt}</div>
    </Html>
  )
  return (
    <>
      {tag(fmt(room.w), [0, 0.02, room.d / 2 + 0.55])}
      {tag(fmt(room.d), [room.w / 2 + 0.6, 0.02, 0])}
    </>
  )
}

/* ---------- scene ---------- */

function Lights({ room }: { room: RoomSpec }) {
  const span = Math.max(room.w, room.d)
  return (
    <>
      <ambientLight intensity={0.45} />
      <hemisphereLight args={['#ffffff', '#b9a98f', 0.7]} />
      <directionalLight
        position={[span * 0.7, room.h * 3 + 2, span * 0.5]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-span}
        shadow-camera-right={span}
        shadow-camera-top={span}
        shadow-camera-bottom={-span}
        shadow-camera-near={0.5}
        shadow-camera-far={span * 6 + 12}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <pointLight position={[0, room.h - 0.35, 0]} intensity={7} color="#ffe9c7" distance={span * 2.5} decay={2} />
    </>
  )
}

function Content() {
  const room = usePlanner((s) => s.room)
  const items = usePlanner((s) => s.items)
  const accentWall = usePlanner((s) => s.accentWall)
  const look = useLook()
  const controls = useRef<OrbitControlsImpl>(null)
  const dragging = useUi((s) => s.dragging)
  const view = useUi((s) => s.view)

  useEffect(() => {
    const up = () => { if (dragState.id) { dragState.id = null; useUi.getState().setDragging(false) } }
    window.addEventListener('pointerup', up)
    return () => window.removeEventListener('pointerup', up)
  }, [])

  return (
    <>
      <color attach="background" args={['#E4E6EA']} />
      <Lights room={room} />
      <Floor room={room} floorType={look.floorType} color={look.floorColor} />
      {WALLS.map((wl) => <Wall key={wl} room={room} wall={wl} color={wl === accentWall ? look.accent : look.wall} pal={look.palette} />)}
      {items.map((it) => <Item key={it.id} item={it} pal={look.palette} />)}
      {view === 'top' && <Dimensions room={room} />}
      <OrbitControls
        ref={controls}
        makeDefault
        enabled={!dragging}
        enableDamping
        dampingFactor={0.1}
        minDistance={1.2}
        maxDistance={30}
        maxPolarAngle={Math.PI / 2.02}
      />
      <CameraRig controls={controls} />
    </>
  )
}

export interface SceneHandle { screenshot: () => string | null }

export const Scene = forwardRef<SceneHandle>(function Scene(_, ref) {
  const glRef = useRef<THREE.WebGLRenderer | null>(null)
  useImperativeHandle(ref, () => ({ screenshot: () => glRef.current?.domElement.toDataURL('image/png') ?? null }))
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [6, 6, 6], fov: 42, near: 0.1, far: 120 }}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
      onCreated={({ gl }) => { glRef.current = gl }}
      onPointerMissed={() => useUi.getState().select(null)}
    >
      <Content />
    </Canvas>
  )
})
