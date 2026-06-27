'use client'

import { useState } from 'react'
import { Inbox, Mail, MailOpen, ChevronRight, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Email } from '@/types/database'

type AliasRef = { id: string; alias: string; label: string | null }

export function InboxClient({
  initialEmails,
  aliases,
}: {
  initialEmails: Email[]
  aliases: AliasRef[]
}) {
  const [emails, setEmails] = useState<Email[]>(initialEmails)
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null)
  const [filterAlias, setFilterAlias] = useState<string>('all')
  const aliasMap = Object.fromEntries(aliases.map((a) => [a.id, a.alias]))

  const filtered = filterAlias === 'all' ? emails : emails.filter((e) => e.alias_id === filterAlias)

  async function markRead(email: Email) {
    if (!email.is_read) {
      const supabase = createClient()
      await supabase.from('emails').update({ is_read: true }).eq('id', email.id)
      setEmails((prev) => prev.map((e) => (e.id === email.id ? { ...e, is_read: true } : e)))
    }
    setSelectedEmail({ ...email, is_read: true })
  }

  function formatDate(str: string) {
    const d = new Date(str)
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="flex gap-4 h-[calc(100vh-200px)]">
      {/* Email list */}
      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col min-w-0">
        {/* Filter bar */}
        <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-800 flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setFilterAlias('all')}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors shrink-0 ${filterAlias === 'all' ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}
          >
            All
          </button>
          {aliases.map((a) => (
            <button
              key={a.id}
              onClick={() => setFilterAlias(a.id)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors shrink-0 ${filterAlias === a.id ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}
            >
              {a.label ?? a.alias.split('@')[0]}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-16">
              <Inbox className="w-8 h-8 text-zinc-300 dark:text-zinc-700 mb-3" />
              <p className="text-sm text-zinc-400">No emails yet</p>
            </div>
          ) : (
            filtered.map((email) => (
              <button
                key={email.id}
                onClick={() => markRead(email)}
                className={`w-full text-left px-5 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors ${selectedEmail?.id === email.id ? 'bg-zinc-50 dark:bg-zinc-800' : ''}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0">
                    {!email.is_read && <div className="w-2 h-2 bg-indigo-500 rounded-full mt-1.5 shrink-0" />}
                    <div className="min-w-0">
                      <p className={`text-sm truncate ${!email.is_read ? 'font-semibold text-zinc-900 dark:text-white' : 'text-zinc-700 dark:text-zinc-300'}`}>
                        {email.from_name ?? email.from_email}
                      </p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 truncate mt-0.5">{email.subject}</p>
                      <p className="text-xs text-zinc-400 font-mono mt-1 truncate">{aliasMap[email.alias_id] ?? email.alias_id}</p>
                    </div>
                  </div>
                  <span className="text-xs text-zinc-400 shrink-0">{formatDate(email.received_at)}</span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Email detail */}
      {selectedEmail && (
        <div className="w-[480px] shrink-0 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-white truncate flex-1 mr-2">{selectedEmail.subject}</h2>
            <button onClick={() => setSelectedEmail(null)} className="p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 space-y-1">
            <div className="flex gap-2 text-xs">
              <span className="text-zinc-400 w-12 shrink-0">From</span>
              <span className="text-zinc-700 dark:text-zinc-300">{selectedEmail.from_name ? `${selectedEmail.from_name} <${selectedEmail.from_email}>` : selectedEmail.from_email}</span>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="text-zinc-400 w-12 shrink-0">To</span>
              <span className="text-zinc-700 dark:text-zinc-300 font-mono">{aliasMap[selectedEmail.alias_id]}</span>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="text-zinc-400 w-12 shrink-0">Date</span>
              <span className="text-zinc-700 dark:text-zinc-300">{formatDate(selectedEmail.received_at)}</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {selectedEmail.body_html ? (
              <div
                className="text-sm text-zinc-700 dark:text-zinc-300 prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: selectedEmail.body_html }}
              />
            ) : (
              <pre className="text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap font-sans leading-relaxed">
                {selectedEmail.body_text ?? '(No content)'}
              </pre>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
