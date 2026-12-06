<script setup lang="ts">
// Decorative 3D version of the ElfUI eye symbol for the landing page hero (Three.js, loaded only in the browser).
// The symbol is extruded from the brand path (brand/elfui-symbol.svg), coloured with the active theme's primary token,
// tilts toward the pointer, blinks now and then, and is circled by a field of particles. A static SVG of the symbol is
// rendered first (server, no JavaScript, no WebGL) and cross-fades to the canvas once the scene is ready. Under
// prefers-reduced-motion the scene renders a single still frame. The whole thing is aria-hidden: it carries no content.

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
  return {
    primary: read('--elf-primary', '#a78bfa'),
    foreground: read('--elf-foreground', '#ffffff'),
  }
}

onMounted(async () => {
  const el = host.value
  if (!el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const THREE = await import('three')
  const { SVGLoader } = await import('three/examples/jsm/loaders/SVGLoader.js')
  if (!host.value) return

  let renderer: InstanceType<typeof THREE.WebGLRenderer>
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  }
  catch {
    return // No WebGL: keep the static symbol.
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.domElement.setAttribute('aria-hidden', 'true')
  renderer.domElement.className = 'absolute inset-0 size-full'
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
  camera.position.set(0, 0, 11)

  // Eye: the brand path, slanted -15 degrees like the logo, extruded with a soft bevel. SVG y points down, so flip it.
  const svg = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path transform="rotate(-15 128 128)" fill-rule="evenodd" d="${EYE_PATH}"/></svg>`)
  const shapes = svg.paths.flatMap(p => SVGLoader.createShapes(p))
  const eyeGeometry = new THREE.ExtrudeGeometry(shapes, { depth: 26, bevelEnabled: true, bevelThickness: 8, bevelSize: 5, bevelSegments: 6, curveSegments: 48 })
  eyeGeometry.center()
  const eyeMaterial = new THREE.MeshPhysicalMaterial({ metalness: 0.35, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.2 })
  const eye = new THREE.Mesh(eyeGeometry, eyeMaterial)
  eye.scale.set(0.0145, -0.0145, 0.0145)

  // A glowing core behind the pupil cut-out that drifts with the pointer, so the eye seems to look around.
  const coreMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.95 })
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 32), coreMaterial)
  core.position.z = -0.55
  const haloMaterial = new THREE.SpriteMaterial({ transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })
  const haloCanvas = document.createElement('canvas')
  haloCanvas.width = haloCanvas.height = 128
  const hctx = haloCanvas.getContext('2d')!
  const gradient = hctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  hctx.fillStyle = gradient
  hctx.fillRect(0, 0, 128, 128)
  const haloTexture = new THREE.CanvasTexture(haloCanvas)
  haloMaterial.map = haloTexture
  const halo = new THREE.Sprite(haloMaterial)
  halo.scale.setScalar(2.6)
  halo.position.z = -0.7

  const eyeGroup = new THREE.Group()
  eyeGroup.add(eye, core, halo)
  scene.add(eyeGroup)

  // Two thin orbit rings and a particle cloud around the eye.
  const ringMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.28, depthWrite: false })
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.008, 8, 160), ringMaterial)
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.006, 8, 160), ringMaterial)
  ringA.rotation.set(1.15, 0.2, 0)
  ringB.rotation.set(1.35, -0.45, 0.3)
  scene.add(ringA, ringB)

  const count = 700
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const radius = 2.1 + Math.random() * 1.9
    const angle = Math.random() * Math.PI * 2
    const spread = (Math.random() - 0.5) * 1.6
    positions[i * 3] = Math.cos(angle) * radius
    positions[i * 3 + 1] = spread * (0.6 + Math.random() * 0.6)
    positions[i * 3 + 2] = Math.sin(angle) * radius
  }
  const particleGeometry = new THREE.BufferGeometry()
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const particleMaterial = new THREE.PointsMaterial({ size: 0.035, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, map: haloTexture })
  const particles = new THREE.Points(particleGeometry, particleMaterial)
  particles.rotation.x = 0.35
  scene.add(particles)

  // Lights: a soft fill, a white key light and a primary-tinted rim light from behind.
  scene.add(new THREE.AmbientLight(0xffffff, 0.55))
  const key = new THREE.DirectionalLight(0xffffff, 2.2)
  key.position.set(3, 4, 6)
  const rim = new THREE.PointLight(0xffffff, 18, 12)
  rim.position.set(-2.5, -1.5, -2.5)
  scene.add(key, rim)

  function applyTheme() {
    const { primary, foreground } = themeColors()
    const p = new THREE.Color().setRGB(...primary, THREE.SRGBColorSpace)
    const f = new THREE.Color().setRGB(...foreground, THREE.SRGBColorSpace)
    eyeMaterial.color.copy(p)
    eyeMaterial.emissive.copy(p).multiplyScalar(0.12)
    coreMaterial.color.copy(f).lerp(p, 0.35)
    haloMaterial.color.copy(p)
    ringMaterial.color.copy(p)
    particleMaterial.color.copy(p).lerp(f, 0.25)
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
  const clock = new THREE.Clock()

  function render() {
    const t = clock.getElapsedTime()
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
    particles.rotation.y = t * 0.06
    ringA.rotation.z = t * 0.12
    ringB.rotation.z = -t * 0.08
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
      const mesh = object as { geometry?: { dispose: () => void } }
      mesh.geometry?.dispose()
    })
    for (const material of [eyeMaterial, coreMaterial, haloMaterial, ringMaterial, particleMaterial]) material.dispose()
    haloTexture.dispose()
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
