'use client'

import { useState } from 'react'
import { Copy, Check, Trash2, Power, Plus, Loader2, AtSign } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Alias } from '@/types/database'

export function AliasesClient({ initialAliases }: { initialAliases: Alias[] }) {
  const [aliases, setAliases] = useState<Alias[]>(initialAliases)
  const [generating, setGenerating] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [labelInput, setLabelInput] = useState('')

  async function generateAlias() {
    setGenerating(true)
    try {
      const res = await fetch('/api/aliases', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ label: labelInput || null }) })
      const data = await res.json()
      if (data.alias) {
        setAliases((prev) => [data.alias, ...prev])
        setLabelInput('')
      }
    } catch (e) {
      console.error(e)
    } finally {
      setGenerating(false)
    }
  }

  async function toggleAlias(id: string, current: boolean) {
    const supabase = createClient()
    const { data } = await supabase
      .from('aliases')
      .update({ is_active: !current, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (data) setAliases((prev) => prev.map((a) => (a.id === id ? data : a)))
  }

  async function deleteAlias(id: string) {
    if (!confirm('Delete this alias? All received emails will also be deleted.')) return
    const supabase = createClient()
    await supabase.from('aliases').delete().eq('id', id)
    setAliases((prev) => prev.filter((a) => a.id !== id))
  }

  async function copyAlias(alias: string, id: string) {
    await navigator.clipboard.writeText(alias)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-4">
      {/* Generate form */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-5">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={labelInput}
            onChange={(e) => setLabelInput(e.target.value)}
            placeholder="Label (optional, e.g. Shopping, Newsletter)"
            className="flex-1 px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
          <button
            onClick={generateAlias}
            disabled={generating}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shrink-0"
          >
            {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            Generate alias
          </button>
        </div>
      </div>

      {/* Alias list */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        {aliases.length === 0 ? (
          <div className="py-16 text-center">
            <AtSign className="w-8 h-8 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
            <p className="text-sm text-zinc-500 dark:text-zinc-400">No aliases yet. Generate one above.</p>
          </div>
        ) : (
          <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {aliases.map((alias) => (
              <li key={alias.id} className="flex items-center justify-between px-5 py-4 gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${alias.is_active ? 'bg-emerald-500' : 'bg-zinc-300 dark:bg-zinc-600'}`} />
                  <div className="min-w-0">
                    <p className="text-sm font-mono text-zinc-800 dark:text-zinc-200 truncate">{alias.alias}</p>
                    {alias.label && (
                      <p className="text-xs text-zinc-400 mt-0.5">{alias.label}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-xs text-zinc-400 mr-2">{alias.emails_received} emails</span>

                  {/* Copy */}
                  <button
                    onClick={() => copyAlias(alias.alias, alias.id)}
                    title="Copy alias"
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    {copiedId === alias.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>

                  {/* Toggle */}
                  <button
                    onClick={() => toggleAlias(alias.id, alias.is_active)}
                    title={alias.is_active ? 'Disable alias' : 'Enable alias'}
                    className={`p-1.5 rounded-lg transition-colors ${alias.is_active ? 'text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950' : 'text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-700 dark:hover:text-zinc-200'}`}
                  >
                    <Power className="w-4 h-4" />
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => deleteAlias(alias.id)}
                    title="Delete alias"
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
