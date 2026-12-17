<script setup lang="ts">
import { nextTick, ref, useTemplateRef, watch } from 'vue'
import { useChat } from '../../composables/useChat'

const open = ref(false)
const draft = ref('')
const { messages, sending, error, send } = useChat()
const input = useTemplateRef<HTMLInputElement>('input')
const toggle = useTemplateRef<HTMLButtonElement>('toggle')
const log = useTemplateRef<HTMLDivElement>('log')

async function setOpen(value: boolean) {
  open.value = value
  await nextTick()
  if (value) input.value?.focus()
  else toggle.value?.focus()
}

async function submit() {
  const text = draft.value.trim()
  if (!text || sending.value) return
  draft.value = ''
  if (!(await send(text))) draft.value = text
}

watch([messages, sending], () => log.value?.scrollTo({ top: log.value.scrollHeight }), { flush: 'post' })
</script>

<template>
  <section v-if="open" id="chat-panel" aria-label="Asistente de repuestos" @keydown.esc="setOpen(false)"
    class="fixed right-3 bottom-24 left-3 z-20 flex h-[min(32rem,70dvh)] flex-col rounded-[2rem] border border-line bg-surface shadow-2xl sm:right-4 sm:left-auto sm:w-96">
    <header class="flex items-center justify-between rounded-t-[2rem] bg-accent py-2 pr-3 pl-5 text-on-accent">
      <h2 class="font-semibold">Asistente de repuestos</h2>
      <button type="button" class="min-h-11 cursor-pointer rounded-full px-3 text-sm font-medium" @click="setOpen(false)">Cerrar</button>
    </header>

    <div ref="log" role="log" class="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
      <p class="w-fit max-w-[85%] rounded-3xl rounded-bl-md bg-bg px-4 py-2">¡Hola! Pregúntame por referencias, precios o disponibilidad. Ej.: ¿Qué hay para Pulsar NS 200?</p>
      <p v-for="(m, i) in messages" :key="i" class="w-fit max-w-[85%] rounded-3xl px-4 py-2 break-words whitespace-pre-wrap"
        :class="m.role === 'user' ? 'ml-auto rounded-br-md bg-accent text-on-accent' : 'rounded-bl-md bg-bg'">
        <span class="sr-only">{{ m.role === 'user' ? 'Tú:' : 'Asistente:' }}</span>{{ m.text }}
      </p>
      <p v-if="sending" class="flex w-fit gap-1 rounded-3xl rounded-bl-md bg-bg px-4 py-3">
        <span class="sr-only">Escribiendo…</span>
        <span v-for="n in 3" :key="n" aria-hidden="true" class="size-2 rounded-full bg-muted motion-safe:animate-bounce" :style="{ animationDelay: `${n * 120}ms` }" />
      </p>
    </div>

    <p v-if="error" role="alert" class="px-5 text-sm text-out">{{ error }}</p>
    <form class="flex gap-2 p-3" @submit.prevent="submit">
      <label for="chat-input" class="sr-only">Tu pregunta</label>
      <input id="chat-input" ref="input" v-model="draft" maxlength="500" autocomplete="off" placeholder="Escribe tu pregunta"
        class="min-w-0 flex-1 rounded-full border border-line bg-bg px-4 py-2" />
      <button type="submit" :disabled="sending" class="min-h-11 cursor-pointer rounded-full bg-accent px-4 font-semibold text-on-accent transition duration-200 enabled:hover:bg-blue-900 enabled:hover:text-white enabled:hover:shadow-md motion-safe:enabled:hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60">Enviar</button>
    </form>
    <span aria-hidden="true" class="absolute right-5 -bottom-2 size-4 rotate-45 border-r border-b border-line bg-surface" />
  </section>

  <button ref="toggle" type="button" :aria-expanded="open" :aria-label="open ? 'Cerrar el asistente' : 'Preguntar al asistente'" @click="setOpen(!open)"
    class="fixed right-4 bottom-4 z-20 grid size-16 cursor-pointer place-items-center rounded-full bg-accent text-on-accent shadow-lg transition motion-safe:hover:scale-105">
    <svg viewBox="0 0 24 24" class="size-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path v-if="open" d="M6 6l12 12M18 6 6 18" />
      <path v-else d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5ZM8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" />
    </svg>
  </button>
</template>
