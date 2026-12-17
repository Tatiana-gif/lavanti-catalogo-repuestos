<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

// Firma visual: líneas finas que fluyen como agua o tela en un tambor, con un destello.
const LINES = 20
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
let frame = 0
let visible = false
let width = 0
let height = 0
const observers: { disconnect(): void }[] = []
const still = matchMedia('(prefers-reduced-motion: reduce)')

const lineY = (i: number, x: number, t: number) => {
  const base = height * (0.15 + (0.7 * i) / (LINES - 1))
  const k = x / width
  return base + Math.sin(k * 5 + t * 0.6 + i * 0.35) * height * 0.09 + Math.sin(k * 11 - t * 0.9 + i) * height * 0.025
}

function draw(t: number) {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx || !width) return
  ctx.clearRect(0, 0, width, height)
  for (let i = 0; i < LINES; i++) {
    ctx.beginPath()
    for (let x = 0; x <= width; x += 8) ctx.lineTo(x, lineY(i, x, t))
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(255,255,255,.22)' : 'rgba(201,184,251,.28)'
    ctx.lineWidth = 0.6 + 0.5 * (1 + Math.sin(t * 0.8 + i))
    ctx.stroke()
  }
  // Destello que recorre una línea con cola que se desvanece.
  const lane = 7
  const head = ((t * 0.12) % 1.3) * width
  const grad = ctx.createLinearGradient(head - 140, 0, head, 0)
  grad.addColorStop(0, 'rgba(255,255,255,0)')
  grad.addColorStop(1, 'rgba(255,255,255,.9)')
  ctx.beginPath()
  for (let x = Math.max(0, head - 140); x <= Math.min(width, head); x += 4) ctx.lineTo(x, lineY(lane, x, t))
  ctx.strokeStyle = grad
  ctx.lineWidth = 2
  ctx.stroke()
}

function loop(ms: number) {
  draw(ms / 1000)
  if (visible && !still.matches && !document.hidden) frame = requestAnimationFrame(loop)
}

function start() {
  cancelAnimationFrame(frame)
  if (still.matches) draw(4)
  else frame = requestAnimationFrame(loop)
}

function resize() {
  const el = canvas.value
  if (!el) return
  const ratio = Math.min(devicePixelRatio, 2)
  width = el.clientWidth
  height = el.clientHeight
  el.width = width * ratio
  el.height = height * ratio
  el.getContext('2d')?.setTransform(ratio, 0, 0, ratio, 0, 0)
  draw(performance.now() / 1000)
}

const onVisibility = () => (document.hidden ? cancelAnimationFrame(frame) : visible && start())

onMounted(() => {
  const el = canvas.value!
  const sizes = new ResizeObserver(resize)
  sizes.observe(el)
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) start()
    else cancelAnimationFrame(frame)
  })
  view.observe(el)
  observers.push(sizes, view)
  document.addEventListener('visibilitychange', onVisibility)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observers.forEach((o) => o.disconnect())
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <canvas ref="canvas" aria-hidden="true" class="block w-full" />
</template>
