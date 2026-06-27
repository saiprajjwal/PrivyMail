import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateUniqueAlias } from '@/lib/alias-generator'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json().catch(() => ({}))
  const label = body.label ?? null

  // Fetch existing aliases to ensure uniqueness
  const { data: existing } = await supabase
    .from('aliases')
    .select('alias')
    .eq('user_id', user.id)

  const existingList = (existing ?? []).map((a) => a.alias)
  const domain = process.env.PRIVYMAIL_DOMAIN ?? 'privymail.com'
  const alias = await generateUniqueAlias(domain, existingList)

  const { data, error } = await supabase
    .from('aliases')
    .insert({ user_id: user.id, alias, label })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ alias: data })
}

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data, error } = await supabase
    .from('aliases')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ aliases: data })
}
