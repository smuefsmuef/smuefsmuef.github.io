<script setup lang="ts">
// Slowly flowing olive fog behind the hero (WebGL fragment shader, no library).
// - Domain-warped fractal noise, rendered at reduced resolution (the fog is soft anyway)
// - The fog drifts away from the mouse a little
// - Pauses while the hero is off screen or the tab is hidden
// - Reduced motion: one still frame. No WebGL: the CSS gradient on the wrapper stays visible.
const { $motion } = useNuxtApp()
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
const ready = ref(false)
let cleanup: (() => void) | undefined

const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }'
const FRAG = `
precision highp float;
uniform vec2 res; uniform float t; uniform vec2 mouse; uniform float mStrength;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p){ float v = 0., a = .5; mat2 r = mat2(.8, .6, -.6, .8);
  for (int i = 0; i < 6; i++) { v += a * noise(p); p = r * p * 2.02; a *= .5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / res;
  vec2 ar = vec2(res.x / res.y, 1.) * 2.2;
  vec2 p = uv * ar, m = mouse * ar;
  float d = distance(p, m);
  p += normalize(p - m + 1e-4) * exp(-d * d * 2.2) * .45 * mStrength;
  float time = t * .045;
  vec2 q = vec2(fbm(p + vec2(0., time)), fbm(p + vec2(5.2, 1.3) - time));
  vec2 r = vec2(fbm(p + 3.5 * q + vec2(1.7, 9.2) + time * 1.3), fbm(p + 3.5 * q + vec2(8.3, 2.8) - time));
  float f = fbm(p + 3. * r);
  vec3 col = mix(vec3(.125, .141, .102), vec3(.36, .40, .24), smoothstep(.15, .75, f));
  col = mix(col, vec3(.62, .67, .47), smoothstep(.45, .95, length(q)) * .75);
  col = mix(col, vec3(.86, .85, .76), smoothstep(.62, 1., f * f * 1.6) * .55);
  col *= .82 + .18 * uv.y;
  gl_FragColor = vec4(col, 1.);
}`

onMounted(() => {
  const el = canvas.value
  const gl = el?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
  if (!el || !gl) return

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return s
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const uRes = gl.getUniformLocation(prog, 'res')
  const uT = gl.getUniformLocation(prog, 't')
  const uM = gl.getUniformLocation(prog, 'mouse')
  const uS = gl.getUniformLocation(prog, 'mStrength')

  const reduced = $motion.reduced
  const scale = window.innerWidth < 768 ? 0.4 : 0.5
  let raf = 0
  let visible = true
  let mx = 0.7, my = 0.5, tx = 0.7, ty = 0.5, strength = 0, target = 0
  const start = performance.now()

  const draw = (now: number) => {
    mx += (tx - mx) * 0.04
    my += (ty - my) * 0.04
    strength += (target - strength) * 0.03
    gl.uniform1f(uT, reduced ? 20 : (now - start) / 1000)
    gl.uniform2f(uM, mx, my)
    gl.uniform1f(uS, strength)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
  const loop = (now: number) => {
    draw(now)
    raf = requestAnimationFrame(loop)
  }
  const play = () => {
    if (reduced || raf || !visible || document.hidden) return
    raf = requestAnimationFrame(loop)
  }
  const pause = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }
  const resize = () => {
    el.width = Math.max(1, Math.round(el.clientWidth * scale))
    el.height = Math.max(1, Math.round(el.clientHeight * scale))
    gl.viewport(0, 0, el.width, el.height)
    gl.uniform2f(uRes, el.width, el.height)
    if (reduced || !raf) draw(performance.now())
  }
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    tx = (e.clientX - r.left) / r.width
    ty = 1 - (e.clientY - r.top) / r.height
    target = 1
  }
  const onLeave = () => { target = 0 }
  const onVisibility = () => (document.hidden ? pause() : play())

  const io = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    visible ? play() : pause()
  })
  io.observe(el)
  const ro = new ResizeObserver(resize)
  ro.observe(el)
  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  document.addEventListener('visibilitychange', onVisibility)

  resize()
  ready.value = true
  play()

  cleanup = () => {
    pause()
    io.disconnect()
    ro.disconnect()
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    document.removeEventListener('visibilitychange', onVisibility)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div class="hero-fog absolute inset-0" aria-hidden="true">
    <canvas ref="canvas" class="h-full w-full transition-opacity duration-[1.6s]" :class="ready ? 'opacity-100' : 'opacity-0'" />
  </div>
</template>

<style scoped>
/* Shown before WebGL starts and when WebGL is not available */
.hero-fog {
  background:
    radial-gradient(60% 70% at 70% 35%, #5c6440 0%, transparent 70%),
    radial-gradient(50% 60% at 30% 70%, #3f4730 0%, transparent 70%),
    #20241a;
}
</style>
