import { ref } from 'vue'

export function useTheme() {
  const dark = ref(document.documentElement.dataset.theme === 'dark')

  function toggle() {
    dark.value = !dark.value
    const theme = dark.value ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* almacenamiento bloqueado */ }
  }

  return { dark, toggle }
}
