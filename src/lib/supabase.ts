import { createBrowserClient } from '@supabase/ssr'

export const SUPABASE_CONFIGURED =
  !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

export function createClient() {
  if (!SUPABASE_CONFIGURED) {
    // Return a dummy client that never fails at module load time
    return null as any
  }
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
