import { ref } from 'vue'

export type View = 'catalogo' | 'inventario'

const read = (): View => (location.hash === '#inventario' ? 'inventario' : 'catalogo')
const view = ref<View>(read())
addEventListener('hashchange', () => (view.value = read()))

/** Vista actual, guardada en la URL para que funcionen atrás y los enlaces. */
export function useView() {
  function go(next: View) {
    if (next !== view.value) location.hash = next
  }
  return { view, go }
}
