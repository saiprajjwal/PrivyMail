import Link from 'next/link'
import { Mail, Clock } from 'lucide-react'

export default function PendingPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-950 rounded-full flex items-center justify-center">
            <Clock className="w-6 h-6 text-amber-600 dark:text-amber-400" />
          </div>
        </div>

        <h1 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
          Account pending approval
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-8 leading-relaxed">
          Your account has been created but hasn&apos;t been approved yet.
          This is a private app — ask the admin to approve your account.
        </p>

        <div className="bg-zinc-100 dark:bg-zinc-900 rounded-lg p-4 text-left mb-6 border border-zinc-200 dark:border-zinc-800">
          <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-1">Admin SQL to approve:</p>
          <p className="text-xs font-mono text-zinc-700 dark:text-zinc-300 break-all">
            update public.profiles set is_approved = true where email = &apos;your@email.com&apos;;
          </p>
        </div>

        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          <Mail className="w-4 h-4" />
          Back to sign in
        </Link>
      </div>
    </div>
  )
}
