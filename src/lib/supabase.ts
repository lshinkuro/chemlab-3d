import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY ?? import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined

// null when env vars are missing: the app then runs on the bundled content only (offline mode).
export const supabase = url && key ? createClient(url, key) : null
