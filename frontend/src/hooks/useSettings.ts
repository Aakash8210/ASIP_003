import { useState } from 'react'
import { apiClient, MeResponse } from '@/lib/api'
import { useAuth } from './useAuth'
import { useToast } from '@/components/ui/Toast'

export function readPreferences(id?: string): Record<string, string | boolean> {
  try { return JSON.parse(localStorage.getItem('asip.preferences.' + id) || '{}') || {} }
  catch { return {} }
}

export function displayName(name: string, format: string | boolean) {
  const words = name.trim().split(/\s+/)
  if (format === 'first') return words[0]
  if (format === 'initials') return words.map(word => word.charAt(0)).join('').toUpperCase()
  return name
}

export function useSettings() {
  const { user, updateProfile } = useAuth()
  const { success, danger } = useToast()
  const key = 'asip.preferences.' + user?.id
  const [preferences, setPreferences] = useState(() => readPreferences(user?.id))
  const [firstName, ...rest] = (user?.name || '').trim().split(/\s+/)
  const [profile, setProfile] = useState<Record<string, string>>({
    ...user?.profile, firstName, lastName: rest.join(' '), email: user?.email || '',
  })
  const [saving, setSaving] = useState(false)
  const saveProfile = async () => {
    if (saving) return
    const { firstName, lastName, ...fields } = profile
    delete fields.email
    const name = [firstName, lastName].join(' ').trim()
    if (!name) return danger('Name required', 'Enter your name before saving.')
    setSaving(true)
    try {
      const result = await apiClient.patch<MeResponse>('/api/auth/me', { name, profile: fields })
      updateProfile({ name: result.user.name, profile: result.user.profile })
      success('Profile updated', 'Your changes have been saved.')
    } catch {
      danger('Profile not saved', 'Check your connection and try again.')
    } finally { setSaving(false) }
  }
  const field = (id: string) => ({
    value: profile[id] ?? '',
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setProfile(prev => ({ ...prev, [id]: e.target.value })),
  })
  const change = (id: string, value: string | boolean) => {
    const next = { ...preferences, [id]: value }
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setPreferences(next)
      window.dispatchEvent(new Event('asip-preferences'))
    } catch { danger('Unable to save preferences', 'Check browser storage permissions.') }
  }
  const selection = (id: string) => ({
    value: String(preferences[id] ?? ''),
    onChange: (event: React.ChangeEvent<HTMLSelectElement>) => change(id, event.target.value),
  })
  const toggle = (item: { id: string; label: string }, initial: boolean) => ({
    'aria-label': item.label,
    checked: Boolean(preferences[item.id] ?? initial),
    onChange: (checked: boolean) => change(item.id, checked),
  })
  return { user, field, saveProfile, saving, selection, toggle }
}
