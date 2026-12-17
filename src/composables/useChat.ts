import { ref } from 'vue'
import type { ChatMessage } from '../../api/chat'

export function useChat() {
  const messages = ref<ChatMessage[]>([])
  const sending = ref(false)
  const error = ref('')

  /** Devuelve true si el asistente respondió. */
  async function send(text: string): Promise<boolean> {
    const history: ChatMessage[] = [...messages.value, { role: 'user', text }]
    messages.value = history
    sending.value = true
    error.value = ''
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      messages.value = [...history, { role: 'model', text: data.reply }]
      return true
    } catch (e) {
      console.error(e)
      messages.value = history.slice(0, -1)
      error.value = e instanceof Error && e.message ? e.message : 'No se pudo enviar. Inténtalo de nuevo.'
      return false
    } finally {
      sending.value = false
    }
  }

  return { messages, sending, error, send }
}
