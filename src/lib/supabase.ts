import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/** null si faltan las variables de entorno. Solo usa la clave publicable. */
export const supabase = url && key ? createClient(url, key) : null
