<script setup lang="ts">
// Decorative 3D version of the ElfUI eye symbol for the landing page hero (Three.js, loaded only in the browser).
// The symbol is extruded from the brand path (brand/elfui-symbol.svg), coloured with the active theme's primary token and
// lit by a studio environment map, tilts toward the pointer, blinks now and then, and is circled by orbit rings with
// travelling lights and a field of twinkling particles. A static SVG of the symbol is rendered first (server, no
// JavaScript, no WebGL) and cross-fades to the canvas once the scene is ready. Under prefers-reduced-motion the scene
// renders a single still frame. The whole thing is aria-hidden: it carries no content.

const EYE_PATH = 'M12.92 131.20A6 6 0 0 1 12.92 124.80A136 136 0 0 1 243.08 124.80A6 6 0 0 1 243.08 131.20A136 136 0 0 1 12.92 131.20ZM128 80A62 62 0 0 1 128 176A62 62 0 0 1 128 80Z'

const host = ref<HTMLDivElement>()
const ready = ref(false)
let cleanup: (() => void) | undefined

/** Resolves any CSS colour (oklch, hex, rgb) to sRGB 0..1 through a 1x1 canvas, since Three.js cannot parse oklch. */
function cssColor(value: string): [number, number, number] {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  ctx.fillStyle = '#000'
  ctx.fillStyle = value
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return [r! / 255, g! / 255, b! / 255]
}

function themeColors() {
  const styles = getComputedStyle(document.documentElement)
  const read = (name: string, fallback: string) => cssColor(styles.getPropertyValue(name).trim() || fallback)
  const background = read('--elf-background', '#000000')
  const luminance = 0.2126 * background[0] + 0.7152 * background[1] + 0.0722 * background[2]
  return {
    primary: read('--elf-primary', '#a78bfa'),
    foreground: read('--elf-foreground', '#ffffff'),
    light: luminance > 0.5,
  }
}

/** A soft round sprite used for the glow behind the pupil and for the travelling ring lights. */
function glowTexture(THREE: typeof import('three')) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.25, 'rgba(255,255,255,0.55)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 256, 256)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

onMounted(async () => {
  const el = host.value
  if (!el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const THREE = await import('three')
  const { SVGLoader } = await import('three/examples/jsm/loaders/SVGLoader.js')
  const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
  if (!host.value) return

  let renderer: InstanceType<typeof THREE.WebGLRenderer>
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  }
  catch {
    return // No WebGL: keep the static symbol.
  }
  // Supersample on standard-density screens so the bevel and the rings stay crisp; cap the cost on dense ones.
  const pixelRatio = Math.min(Math.max(window.devicePixelRatio, 1.5), 2.5)
  renderer.setPixelRatio(pixelRatio)
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.toneMappingExposure = 1
  renderer.domElement.setAttribute('aria-hidden', 'true')
  renderer.domElement.className = 'absolute inset-0 size-full'
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = environment

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
  camera.position.set(0, 0, 11.5)

  // Eye: the brand path, slanted -15 degrees like the logo, extruded with a smooth rounded bevel. SVG y points down: flip it.
  const svg = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path transform="rotate(-15 128 128)" fill-rule="evenodd" d="${EYE_PATH}"/></svg>`)
  const shapes = svg.paths.flatMap(p => SVGLoader.createShapes(p))
  const eyeGeometry = new THREE.ExtrudeGeometry(shapes, { depth: 24, bevelEnabled: true, bevelThickness: 10, bevelSize: 6, bevelSegments: 14, curveSegments: 160 })
  eyeGeometry.center()
  eyeGeometry.computeVertexNormals()
  const eyeMaterial = new THREE.MeshPhysicalMaterial({
    metalness: 0.1,
    roughness: 0.24,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    iridescence: 0.18,
    iridescenceIOR: 1.4,
    envMapIntensity: 0.55,
  })
  const eye = new THREE.Mesh(eyeGeometry, eyeMaterial)
  eye.scale.set(0.0145, -0.0145, 0.0145)

  // A glowing core behind the pupil cut-out that drifts with the pointer, so the eye seems to look around.
  const coreMaterial = new THREE.MeshBasicMaterial({ toneMapped: false })
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.42, 64, 64), coreMaterial)
  core.position.z = -0.55
  const glow = glowTexture(THREE)
  const haloMaterial = new THREE.SpriteMaterial({ map: glow, transparent: true, opacity: 0.6, depthWrite: false, toneMapped: false })
  const halo = new THREE.Sprite(haloMaterial)
  halo.scale.setScalar(3)
  halo.position.z = -0.75

  const eyeGroup = new THREE.Group()
  eyeGroup.add(eye, core, halo)
  scene.add(eyeGroup)

  // Orbit rings, each with a small light travelling along it.
  const ringMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.4, depthWrite: false, toneMapped: false })
  const rings = [
    { radius: 2.6, tube: 0.011, tilt: [1.15, 0.2, 0], speed: 0.35 },
    { radius: 3.05, tube: 0.008, tilt: [1.38, -0.45, 0.3], speed: -0.22 },
  ].map(({ radius, tube, tilt, speed }) => {
    const pivot = new THREE.Group()
    pivot.rotation.set(tilt[0]!, tilt[1]!, tilt[2]!)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 360), ringMaterial)
    const spark = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, transparent: true, depthWrite: false, toneMapped: false }))
    spark.scale.setScalar(0.42)
    pivot.add(ring, spark)
    scene.add(pivot)
    return { pivot, ring, spark, radius, speed }
  })

  // Twinkling particles: per-point size and phase, soft round sprites drawn by a small shader.
  const count = 1400
  const positions = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const phases = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const radius = 2 + Math.random() ** 0.7 * 2.4
    const angle = Math.random() * Math.PI * 2
    positions[i * 3] = Math.cos(angle) * radius
    positions[i * 3 + 1] = (Math.random() - 0.5) * 1.8 * (0.5 + Math.random() * 0.7)
    positions[i * 3 + 2] = Math.sin(angle) * radius
    sizes[i] = 0.6 + Math.random() * Math.random() * 2.6
    phases[i] = Math.random() * Math.PI * 2
  }
  const particleGeometry = new THREE.BufferGeometry()
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
  particleGeometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1))
  const particleMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color() },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: 1 },
    },
    vertexShader: /* glsl */ `
      attribute float size;
      attribute float phase;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = size * uPixelRatio * (14.0 / -mv.z);
        vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * (0.8 + fract(phase) * 1.6) + phase * 6.0));
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor, a * a * vAlpha * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
  })
  const particles = new THREE.Points(particleGeometry, particleMaterial)
  particles.rotation.x = 0.35
  scene.add(particles)

  // Lights on top of the environment: a white key light and a primary-tinted rim light from behind.
  const key = new THREE.DirectionalLight(0xffffff, 1.2)
  key.position.set(3, 4, 6)
  const rim = new THREE.PointLight(0xffffff, 26, 14)
  rim.position.set(-2.5, -1.5, -2.5)
  scene.add(key, rim)

  function applyTheme() {
    const { primary, foreground, light } = themeColors()
    const p = new THREE.Color().setRGB(...primary, THREE.SRGBColorSpace)
    const f = new THREE.Color().setRGB(...foreground, THREE.SRGBColorSpace)
    eyeMaterial.color.copy(p)
    eyeMaterial.emissive.copy(p).multiplyScalar(0.08)
    coreMaterial.color.copy(f).lerp(p, light ? 0.55 : 0.25)
    haloMaterial.color.copy(p)
    ringMaterial.color.copy(p)
    for (const ring of rings) (ring.spark.material as InstanceType<typeof THREE.SpriteMaterial>).color.copy(p).lerp(f, 0.3)
    particleMaterial.uniforms.uColor!.value.copy(p).lerp(f, light ? 0 : 0.2)
    // Additive glow vanishes on light backgrounds, so blend normally there.
    const blending = light ? THREE.NormalBlending : THREE.AdditiveBlending
    for (const material of [haloMaterial, particleMaterial, ...rings.map(r => r.spark.material as InstanceType<typeof THREE.SpriteMaterial>)]) {
      material.blending = blending
      material.needsUpdate = true
    }
    haloMaterial.opacity = light ? 0.35 : 0.6
    ringMaterial.opacity = light ? 0.5 : 0.4
    particleMaterial.uniforms.uOpacity!.value = light ? 0.75 : 1
    rim.color.copy(p)
  }
  applyTheme()

  function resize() {
    const { width, height } = el!.getBoundingClientRect()
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
  }
  resize()

  const pointer = { x: 0, y: 0 }
  const onPointer = (event: PointerEvent) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1
  }

  let frame = 0
  let visible = true
  let nextBlink = 2.5
  const timer = new THREE.Timer()

  function render() {
    timer.update()
    const t = timer.getElapsed()
    // Ease the eye toward the pointer, with a slow idle sway on top.
    eyeGroup.rotation.y += ((pointer.x * 0.45 + Math.sin(t * 0.5) * 0.08) - eyeGroup.rotation.y) * 0.06
    eyeGroup.rotation.x += ((pointer.y * 0.35 + Math.cos(t * 0.4) * 0.05) - eyeGroup.rotation.x) * 0.06
    eyeGroup.position.y = Math.sin(t * 0.9) * 0.08
    core.position.x += (pointer.x * 0.28 - core.position.x) * 0.08
    core.position.y += (-pointer.y * 0.2 - core.position.y) * 0.08
    halo.position.x = core.position.x
    halo.position.y = core.position.y
    // Blink: squash the eye vertically for ~160 ms every few seconds.
    if (t > nextBlink) {
      const k = (t - nextBlink) / 0.16
      eyeGroup.scale.y = k < 1 ? 1 - Math.sin(k * Math.PI) * 0.9 : 1
      if (k >= 1) nextBlink = t + 3.5 + Math.random() * 4
    }
    for (const ring of rings) {
      const a = t * ring.speed
      ring.spark.position.set(Math.cos(a) * ring.radius, Math.sin(a) * ring.radius, 0)
    }
    particles.rotation.y = t * 0.05
    particleMaterial.uniforms.uTime!.value = t
    renderer.render(scene, camera)
  }

  function loop() {
    if (!visible || document.hidden) {
      frame = 0
      return
    }
    render()
    frame = requestAnimationFrame(loop)
  }
  function start() {
    if (!reduced && !frame) frame = requestAnimationFrame(loop)
  }

  const resizeObserver = new ResizeObserver(() => {
    resize()
    if (reduced) render()
  })
  resizeObserver.observe(el)
  const themeObserver = new MutationObserver(() => {
    applyTheme()
    if (reduced) render()
  })
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'style', 'class'] })
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true
    start()
  })
  intersection.observe(el)
  const onVisibility = () => start()
  document.addEventListener('visibilitychange', onVisibility)
  if (!reduced) window.addEventListener('pointermove', onPointer, { passive: true })

  render()
  start()
  ready.value = true

  cleanup = () => {
    cancelAnimationFrame(frame)
    resizeObserver.disconnect()
    themeObserver.disconnect()
    intersection.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('pointermove', onPointer)
    scene.traverse((object) => {
      const item = object as { geometry?: { dispose: () => void }, material?: { dispose: () => void } }
      item.geometry?.dispose()
      item.material?.dispose()
    })
    glow.dispose()
    environment.dispose()
    pmrem.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div ref="host" class="relative aspect-square w-full" aria-hidden="true">
    <svg
      viewBox="0 0 256 256"
      class="absolute inset-[22%] size-[56%] transition-opacity duration-700"
      :class="ready ? 'opacity-0' : 'opacity-100'"
    >
      <path class="fill-primary" transform="rotate(-15 128 128)" fill-rule="evenodd" :d="EYE_PATH" />
    </svg>
  </div>
</template>
