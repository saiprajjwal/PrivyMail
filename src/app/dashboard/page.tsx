import { createClient } from '@/lib/supabase/server'
import { AtSign, Inbox, TrendingUp, Shield } from 'lucide-react'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [{ count: aliasCount }, { count: emailCount }, { data: recentAliases }] = await Promise.all([
    supabase.from('aliases').select('*', { count: 'exact', head: true }).eq('user_id', user!.id),
    supabase.from('emails').select('*', { count: 'exact', head: true }).eq('user_id', user!.id),
    supabase.from('aliases').select('*').eq('user_id', user!.id).order('created_at', { ascending: false }).limit(3),
  ])

  const { count: unreadCount } = await supabase
    .from('emails')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user!.id)
    .eq('is_read', false)

  const stats = [
    { label: 'Active aliases', value: aliasCount ?? 0, icon: AtSign, color: 'text-indigo-600' },
    { label: 'Emails received', value: emailCount ?? 0, icon: Inbox, color: 'text-emerald-600' },
    { label: 'Unread', value: unreadCount ?? 0, icon: TrendingUp, color: 'text-amber-500' },
  ]

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white">Overview</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Your PrivyMail dashboard</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-5">
            <div className={`${s.color} mb-3`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div className="text-2xl font-bold text-zinc-900 dark:text-white">{s.value}</div>
            <div className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent aliases */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100 dark:border-zinc-800">
          <h2 className="font-medium text-zinc-900 dark:text-white text-sm">Recent aliases</h2>
          <Link href="/dashboard/aliases" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
            View all
          </Link>
        </div>

        {!recentAliases || recentAliases.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <Shield className="w-8 h-8 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
            <p className="text-sm text-zinc-500 dark:text-zinc-400">No aliases yet.</p>
            <Link
              href="/dashboard/aliases"
              className="mt-3 inline-block text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
            >
              Create your first alias
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {recentAliases.map((alias) => (
              <li key={alias.id} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${alias.is_active ? 'bg-emerald-500' : 'bg-zinc-300 dark:bg-zinc-600'}`} />
                  <span className="text-sm font-mono text-zinc-700 dark:text-zinc-300">{alias.alias}</span>
                </div>
                <span className="text-xs text-zinc-400">{alias.emails_received} emails</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
