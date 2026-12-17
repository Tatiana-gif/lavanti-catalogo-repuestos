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
  <section v-if="open" aria-label="Asistente de repuestos" @keydown.esc="setOpen(false)"
    class="fixed inset-x-3 bottom-3 z-20 flex h-[min(32rem,75dvh)] flex-col rounded-2xl border border-line bg-surface shadow-2xl sm:right-4 sm:left-auto sm:w-96">
    <header class="flex items-center justify-between border-b border-line px-4 py-2">
      <h2 class="font-semibold">Asistente de repuestos</h2>
      <button type="button" class="min-h-11 cursor-pointer px-2 text-sm font-medium" @click="setOpen(false)">Cerrar</button>
    </header>

    <div ref="log" role="log" class="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
      <p class="text-muted">Pregunta por referencias, precios o disponibilidad. Ej.: ¿Qué hay para Pulsar NS 200?</p>
      <p v-for="(m, i) in messages" :key="i" class="w-fit max-w-[85%] rounded-2xl px-3 py-2 break-words whitespace-pre-wrap"
        :class="m.role === 'user' ? 'ml-auto bg-accent text-on-accent' : 'bg-bg'">
        <span class="sr-only">{{ m.role === 'user' ? 'Tú:' : 'Asistente:' }}</span>{{ m.text }}
      </p>
      <p v-if="sending" class="text-muted">Escribiendo…</p>
    </div>

    <p v-if="error" role="alert" class="px-4 text-sm text-out">{{ error }}</p>
    <form class="flex gap-2 p-3" @submit.prevent="submit">
      <label for="chat-input" class="sr-only">Tu pregunta</label>
      <input id="chat-input" ref="input" v-model="draft" maxlength="500" autocomplete="off" placeholder="Escribe tu pregunta"
        class="min-w-0 flex-1 rounded-xl border border-line bg-bg px-3 py-2" />
      <button type="submit" :disabled="sending" class="min-h-11 cursor-pointer rounded-full bg-accent px-4 font-semibold text-on-accent disabled:opacity-60">Enviar</button>
    </form>
  </section>

  <button v-else ref="toggle" type="button" @click="setOpen(true)"
    class="fixed right-4 bottom-4 z-20 min-h-12 cursor-pointer rounded-full bg-accent px-5 font-semibold text-on-accent shadow-lg">
    Preguntar al asistente
  </button>
</template>
