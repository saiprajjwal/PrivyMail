import { createClient } from '@/lib/supabase/server'
import { InboxClient } from '@/components/ui/InboxClient'

export default async function InboxPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: aliases } = await supabase
    .from('aliases')
    .select('id, alias, label')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })

  const { data: emails } = await supabase
    .from('emails')
    .select('*')
    .eq('user_id', user!.id)
    .order('received_at', { ascending: false })
    .limit(50)

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white">Inbox</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Emails received across all your aliases
        </p>
      </div>

      <InboxClient
        initialEmails={emails ?? []}
        aliases={aliases ?? []}
      />
    </div>
  )
}
