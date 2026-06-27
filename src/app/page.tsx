import Link from 'next/link'
import { Shield, Zap, Lock, Mail, ArrowRight, Check } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Nav */}
      <nav className="border-b border-zinc-100 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Mail className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-zinc-900 dark:text-white text-lg">PrivyMail</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/login"
              className="text-sm bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Get started free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-full text-sm font-medium mb-8">
          <Shield className="w-3.5 h-3.5" />
          Privacy-first email
        </div>

        <h1 className="text-5xl sm:text-6xl font-bold text-zinc-900 dark:text-white leading-tight mb-6">
          Your real inbox,
          <br />
          <span className="text-indigo-600">always private.</span>
        </h1>

        <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto mb-10">
          Generate professional email aliases instantly. Forward everything to your real inbox.
          Disable or delete aliases when you&apos;re done.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-base"
          >
            Create free account
            <ArrowRight className="w-4 h-4" />
          </Link>
          <span className="text-sm text-zinc-400">No credit card required</span>
        </div>

        {/* Alias examples */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {[
            'alex.morgan@privymail.com',
            'emma.carter@privymail.com',
            'nathan.cole37@privymail.com',
            'olivia.hayes@privymail.com',
            'liam.brooks@privymail.com',
          ].map((alias) => (
            <span
              key={alias}
              className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-mono text-zinc-700 dark:text-zinc-300"
            >
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
              {alias}
            </span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-zinc-100 dark:border-zinc-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-5 h-5" />,
              title: 'Generate instantly',
              desc: 'Create realistic, professional aliases in one click. No random strings, no ugly hashes.',
            },
            {
              icon: <Lock className="w-5 h-5" />,
              title: 'Full control',
              desc: 'Enable, disable, or delete aliases anytime. Spam? Just turn it off.',
            },
            {
              icon: <Mail className="w-5 h-5" />,
              title: 'Built-in inbox',
              desc: 'Every alias gets its own inbox. View emails with sender, subject, and full body.',
            },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-xl border border-zinc-100 dark:border-zinc-800">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-zinc-100 dark:border-zinc-800">
        <div className="max-w-sm mx-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 text-center shadow-sm">
          <div className="text-3xl font-bold text-zinc-900 dark:text-white mb-1">Free</div>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">No credit card required</p>
          <ul className="space-y-3 text-sm text-left mb-8">
            {['5 active aliases', 'Full inbox access', 'Enable / disable aliases', 'Copy alias in one click'].map((f) => (
              <li key={f} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <Link
            href="/login"
            className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-medium text-sm transition-colors"
          >
            Get started free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 dark:border-zinc-800 py-8 text-center">
        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} PrivyMail. Built for privacy.
        </p>
      </footer>
    </div>
  )
}
