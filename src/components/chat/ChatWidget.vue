<script setup lang="ts">
import { nextTick, ref, useTemplateRef, watch } from 'vue'
import { useChat } from '../../composables/useChat'
import FlowLines from '../inventory/FlowLines.vue'

const open = defineModel<boolean>('open', { required: true })
const draft = ref('')
const { messages, sending, error, send } = useChat()
const input = useTemplateRef<HTMLInputElement>('input')
const log = useTemplateRef<HTMLDivElement>('log')

const suggestions = ['¿Qué está agotado?', '¿Qué repuestos hay para secadoras?', '¿Cuánto cuesta el motor de lavado?']

// Al abrir, el foco va al campo; al cerrar, vuelve al botón que lo abrió.
let opener: HTMLElement | null = null
watch(open, async (value) => {
  // En celular el chat ocupa la pantalla: se bloquea el desplazamiento de la página de atrás.
  document.documentElement.classList.toggle('chat-open', value)
  if (value) opener = document.activeElement as HTMLElement | null
  await nextTick()
  if (value) input.value?.focus()
  else opener?.focus()
})

async function ask(text: string) {
  text = text.trim()
  if (!text || sending.value) return
  draft.value = ''
  if (!(await send(text))) draft.value = text
}

watch([messages, sending], () => log.value?.scrollTo({ top: log.value.scrollHeight }), { flush: 'post' })
</script>

<template>
  <!-- En computador, burbuja sobre las vistas; en celular, pantalla completa que se ajusta al teclado. -->
  <Transition name="bubble">
    <aside v-if="open" id="chat-panel" aria-labelledby="chat-title" @keydown.esc="open = false"
      class="fixed inset-0 z-50 flex flex-col bg-surface pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] md:inset-auto md:right-[max(1.5rem,env(safe-area-inset-right))] md:bottom-26 md:z-40 md:h-[min(34rem,calc(100dvh-10rem))] md:w-96 md:rounded-[32px_0_32px_0] md:border md:border-line md:pt-0 md:pb-0 md:shadow-[0_24px_60px_-20px_rgb(82_31_255/.45)]">
      <header class="hero-dark shrink-0 overflow-hidden md:rounded-tl-[32px]">
        <FlowLines class="absolute inset-0 -z-10 h-full opacity-60" />
        <div class="flex items-center justify-between gap-3 py-2.5 pr-2 pl-4 sm:py-3 sm:pl-5">
          <div>
            <h2 id="chat-title" class="text-base font-extrabold sm:text-lg">Asistente de repuestos</h2>
            <p class="text-xs text-[#c9c9d1]">Responde con el catálogo de ejemplo</p>
          </div>
          <button type="button" aria-label="Cerrar el asistente" class="grid size-11 cursor-pointer place-items-center rounded-full text-white transition-colors duration-250 hover:bg-white/15" @click="open = false">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
      </header>

      <div ref="log" role="log" aria-live="polite" class="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-3 text-[15px] sm:p-4">
        <p class="w-fit max-w-[88%] rounded-[18px_18px_18px_4px] bg-alt px-4 py-2.5">
          Hola. Pregúntame por referencias, precios, disponibilidad o compatibilidad de repuestos para lavadoras y secadoras.
        </p>
        <div v-if="!messages.length" class="flex flex-col items-start gap-2">
          <button v-for="s in suggestions" :key="s" type="button" :disabled="sending" @click="ask(s)"
            class="leaf-btn hover-chip min-h-11 cursor-pointer border border-accent bg-lila px-4 text-left text-sm font-semibold text-title">
            {{ s }}
          </button>
        </div>
        <p v-for="(m, i) in messages" :key="i" class="w-fit max-w-[88%] px-4 py-2.5 break-words whitespace-pre-wrap"
          :class="m.role === 'user' ? 'ml-auto rounded-[18px_18px_4px_18px] bg-accent-btn text-on-accent' : 'rounded-[18px_18px_18px_4px] bg-alt'">
          <span class="sr-only">{{ m.role === 'user' ? 'Tú:' : 'Asistente:' }}</span>{{ m.text }}
        </p>
        <p v-if="sending" class="flex w-fit gap-1 rounded-[18px_18px_18px_4px] bg-alt px-4 py-3.5">
          <span class="sr-only">Escribiendo…</span>
          <span v-for="n in 3" :key="n" aria-hidden="true" class="typing size-2 rounded-full bg-muted" :style="{ animationDelay: `${n * 160}ms` }" />
        </p>
      </div>

      <p v-if="error" role="alert" class="px-5 text-sm font-semibold text-out">{{ error }}</p>
      <form class="flex gap-2 border-t border-line p-2.5 sm:p-3" @submit.prevent="ask(draft)">
        <label for="chat-input" class="sr-only">Tu pregunta</label>
        <input id="chat-input" ref="input" v-model="draft" maxlength="500" autocomplete="off" placeholder="Ej.: ¿hay presostato?"
          class="leaf-btn min-h-11 min-w-0 flex-1 border border-line bg-bg px-3 text-base transition-colors duration-250 hover:border-accent sm:px-4" />
        <button type="submit" :disabled="sending" class="btn btn-primary shrink-0 px-4">Enviar <span class="arrow max-[359px]:hidden" aria-hidden="true">→</span></button>
      </form>
      <!-- Cola de la burbuja, apuntando al botón. -->
      <span aria-hidden="true" class="absolute right-11 -bottom-2 size-4 max-md:hidden rotate-45 border-r border-b border-line bg-surface" />
    </aside>
  </Transition>

  <button type="button" :aria-expanded="open" aria-controls="chat-panel" :aria-label="open ? 'Cerrar el asistente' : 'Preguntar al asistente'" @click="open = !open"
    :class="{ 'max-md:hidden': open }"
    class="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[calc(5rem+env(safe-area-inset-bottom))] z-40 grid size-16 cursor-pointer place-items-center rounded-full bg-accent-btn text-on-accent shadow-[0_12px_28px_-10px_rgb(82_31_255/.7)] transition duration-250 ease-(--ease) md:right-[max(1.5rem,env(safe-area-inset-right))] md:bottom-[max(1.5rem,env(safe-area-inset-bottom))] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:bg-[#521fff] [@media(hover:hover)]:hover:shadow-[0_16px_32px_-10px_rgb(82_31_255/.8)]">
    <svg viewBox="0 0 24 24" class="size-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path v-if="open" d="M6 6l12 12M18 6 6 18" />
      <path v-else d="M20 12a8 8 0 0 1-11.7 7.1L4 20l1-4.1A8 8 0 1 1 20 12ZM8.5 12h.01M12 12h.01M15.5 12h.01" />
    </svg>
  </button>
</template>
