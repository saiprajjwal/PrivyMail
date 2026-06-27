'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Profile } from '@/types/database'
import { Check } from 'lucide-react'

export function SettingsClient({ profile }: { profile: Profile | null }) {
  const [fullName, setFullName] = useState(profile?.full_name ?? '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const supabase = createClient()
    await supabase
      .from('profiles')
      .update({ full_name: fullName, updated_at: new Date().toISOString() })
      .eq('id', profile!.id)
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Profile */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
        <h2 className="font-medium text-zinc-900 dark:text-white mb-4">Profile</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Email</label>
            <input
              type="email"
              value={profile?.email ?? ''}
              disabled
              className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 text-sm cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Full name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {saved ? <><Check className="w-4 h-4" /> Saved</> : saving ? 'Saving…' : 'Save changes'}
          </button>
        </form>
      </div>

      {/* Plan — Stripe-ready placeholder */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
        <h2 className="font-medium text-zinc-900 dark:text-white mb-1">Plan</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">You are on the <span className="font-medium text-zinc-700 dark:text-zinc-300">Free</span> plan.</p>
        <button
          disabled
          className="text-sm bg-zinc-100 dark:bg-zinc-800 text-zinc-400 px-4 py-2 rounded-lg cursor-not-allowed font-medium"
          title="Coming soon"
        >
          Upgrade to Pro — coming soon
        </button>
      </div>

      {/* Danger zone */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-red-200 dark:border-red-900 p-6">
        <h2 className="font-medium text-red-600 dark:text-red-400 mb-1">Danger zone</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">Permanently delete your account and all data.</p>
        <button
          disabled
          className="text-sm border border-red-200 dark:border-red-800 text-red-400 px-4 py-2 rounded-lg cursor-not-allowed font-medium"
        >
          Delete account
        </button>
      </div>
    </div>
  )
}
