import type { SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY ?? import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined

// false when env vars are missing: the app then runs on the bundled content only (offline mode).
export const hasSupabase = !!(url && key)

// The client (~200 KB) loads after first paint. `supabase` is a live binding: null until `supabaseReady` resolves.
export let supabase: SupabaseClient | null = null
export const supabaseReady: Promise<SupabaseClient | null> = hasSupabase
  ? import('@supabase/supabase-js').then(({ createClient }) => (supabase = createClient(url!, key!)))
  : Promise.resolve(null)
