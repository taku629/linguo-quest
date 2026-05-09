'use client'
import { useState, useEffect } from 'react'
import { createClient, SUPABASE_CONFIGURED } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'
import type { UserProgress } from '@/types'

const STORAGE_KEY = 'lingostar_progress'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    if (!SUPABASE_CONFIGURED || !supabase) {
      setLoading(false)
      return
    }

    supabase.auth.getSession().then(({ data }: any) => {
      setUser(data?.session?.user ?? null)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/` },
    })
  }

  const signInWithGitHub = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: `${window.location.origin}/` },
    })
  }

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  const syncProgressToCloud = async (progress: UserProgress) => {
    if (!user || !SUPABASE_CONFIGURED || !supabase) return
    try {
      await supabase.from('user_progress').upsert({
        user_id: user.id,
        progress_data: progress,
        updated_at: new Date().toISOString(),
      })
    } catch (err) {
      console.warn('Cloud sync failed:', err)
    }
  }

  const loadProgressFromCloud = async (): Promise<UserProgress | null> => {
    if (!user || !SUPABASE_CONFIGURED || !supabase) return null
    try {
      const { data } = await supabase
        .from('user_progress')
        .select('progress_data')
        .eq('user_id', user.id)
        .single()
      return data?.progress_data ?? null
    } catch {
      return null
    }
  }

  return {
    user,
    loading,
    signInWithGoogle,
    signInWithGitHub,
    signOut,
    syncProgressToCloud,
    loadProgressFromCloud,
    isSupabaseConfigured: SUPABASE_CONFIGURED,
  }
}
