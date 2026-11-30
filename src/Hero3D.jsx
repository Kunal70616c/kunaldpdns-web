import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import { useMemo, useRef } from 'react'

const vert = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`
const frag = `
uniform sampler2D map; uniform vec2 mouse; uniform float aspect; uniform float scroll;
varying vec2 vUv;
void main(){
  vec4 t = texture2D(map, vUv);
  float l = dot(t.rgb, vec3(.299,.587,.114));
  vec2 p = vUv * vec2(aspect,1.) * 120.;
  float a = .5236; mat2 r = mat2(cos(a),-sin(a),sin(a),cos(a));
  float d = length(fract(r*p) - .5);
  float rad = sqrt(clamp(l*1.15,0.,1.)) * .62;
  float dots = 1. - smoothstep(rad-.07, rad+.07, d);
  float m = distance(vUv*vec2(aspect,1.), mouse*vec2(aspect,1.));
  float reveal = (1. - smoothstep(.0,.2,m)) * (1.-scroll);
  vec3 col = mix(vec3(.92)*dots, t.rgb*.92, reveal);
  gl_FragColor = vec4(col, t.a * (1.-scroll*.8));
}`

function Portrait() {
  const tex = useLoader(THREE.TextureLoader, '/portrait.png')
  const mesh = useRef()
  const mouse = useRef(new THREE.Vector2(.5,.5))
  const aspect = tex.image.width / tex.image.height
  const uniforms = useMemo(() => ({ map:{value:tex}, mouse:{value:new THREE.Vector2(.5,.5)}, aspect:{value:aspect}, scroll:{value:0} }), [tex, aspect])
  useFrame(({ pointer, viewport }, dt) => {
    mouse.current.lerp(new THREE.Vector2(pointer.x*.5+.5, pointer.y*.5+.5), 1 - Math.pow(.001, dt))
    uniforms.mouse.value.copy(mouse.current)
    const s = Math.min(window.scrollY / window.innerHeight, 1)
    uniforms.scroll.value = s
    mesh.current.rotation.y = (mouse.current.x - .5) * .25
    mesh.current.rotation.x = -(mouse.current.y - .5) * .12
    mesh.current.position.y = s * .8
    const h = Math.min(4.2, (viewport.width * .9) / aspect)
    mesh.current.scale.set(h * aspect, h, 1)
  })
  return (
    <mesh ref={mesh}>
      <planeGeometry args={[1,1]} />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent />
    </mesh>
  )
}

// Gothic spires + ring: wireframe geometry drifting at different parallax depths
function Wireframes() {
  const g = useRef()
  const items = useMemo(() => [
    { geo: new THREE.ConeGeometry(.35, 3.2, 4), pos: [-2.6, -.3, -1.5], spd: .15 },
    { geo: new THREE.ConeGeometry(.22, 2.2, 4), pos: [2.8, .4, -2], spd: .2 },
    { geo: new THREE.OctahedronGeometry(.6), pos: [2.2, -1.4, .2], spd: .35 },
    { geo: new THREE.TorusGeometry(2.4, .008, 4, 6), pos: [0, 0, -2.5], spd: .05 },
    { geo: new THREE.IcosahedronGeometry(.9, 0), pos: [-2.2, 1.5, -.8], spd: .25 }
  ], [])
  useFrame(({ pointer, clock }) => {
    const t = clock.elapsedTime, s = Math.min(window.scrollY / window.innerHeight, 1.5)
    g.current.children.forEach((c, i) => {
      c.rotation.y = t * items[i].spd; c.rotation.x = t * items[i].spd * .4
    })
    g.current.position.x += (pointer.x * .5 - g.current.position.x) * .04
    g.current.position.y += (pointer.y * .3 + s * 1.5 - g.current.position.y) * .04
  })
  return (
    <group ref={g}>
      {items.map((it, i) => (
        <mesh key={i} geometry={it.geo} position={it.pos}>
          <meshBasicMaterial wireframe color="#EAEAEA" transparent opacity={.22} />
        </mesh>
      ))}
    </group>
  )
}

export default function Hero3D() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 6], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <Wireframes />
      <Portrait />
    </Canvas>
  )
}
