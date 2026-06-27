import { createClient } from '@/lib/supabase/server'
import { AliasesClient } from '@/components/ui/AliasesClient'

export default async function AliasesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: aliases } = await supabase
    .from('aliases')
    .select('*')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white">Aliases</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Manage your email aliases
        </p>
      </div>

      <AliasesClient initialAliases={aliases ?? []} />
    </div>
  )
}
