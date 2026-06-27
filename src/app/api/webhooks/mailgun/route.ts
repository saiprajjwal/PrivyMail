import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database'
import crypto from 'crypto'

function verifyMailgunSignature(
  signingKey: string,
  timestamp: string,
  token: string,
  signature: string
): boolean {
  const value = timestamp + token
  const hash = crypto
    .createHmac('sha256', signingKey)
    .update(value)
    .digest('hex')
  return hash === signature
}

export async function POST(request: NextRequest) {
  const signingKey = process.env.MAILGUN_WEBHOOK_SIGNING_KEY

  // Parse form data from Mailgun
  const formData = await request.formData()

  const timestamp = formData.get('timestamp') as string
  const token = formData.get('token') as string
  const signature = formData.get('signature') as string

  // Verify webhook signature
  if (signingKey) {
    const valid = verifyMailgunSignature(signingKey, timestamp, token, signature)
    if (!valid) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }
  }

  const recipient = formData.get('recipient') as string
  const sender = formData.get('sender') as string
  const from = formData.get('from') as string
  const subject = formData.get('subject') as string
  const bodyPlain = formData.get('body-plain') as string | null
  const bodyHtml = formData.get('body-html') as string | null
  const rawPayload: Record<string, string> = {}
  formData.forEach((v, k) => { rawPayload[k] = v.toString() })

  if (!recipient) {
    return NextResponse.json({ error: 'No recipient' }, { status: 400 })
  }

  // Use service role client (bypasses RLS for webhook inserts)
  const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  // Look up the alias
  const { data: aliasRow } = await supabase
    .from('aliases')
    .select('id, user_id, is_active')
    .eq('alias', recipient.toLowerCase())
    .single()

  if (!aliasRow) {
    // Unknown alias — silently accept to avoid Mailgun retries
    return NextResponse.json({ ok: true })
  }

  if (!aliasRow.is_active) {
    return NextResponse.json({ ok: true, skipped: 'alias disabled' })
  }

  // Parse from name
  const fromNameMatch = from.match(/^(.+?)\s*</)
  const fromName = fromNameMatch ? fromNameMatch[1].trim() : null

  const { error } = await supabase.from('emails').insert({
    alias_id: aliasRow.id,
    user_id: aliasRow.user_id,
    from_email: sender,
    from_name: fromName,
    subject: subject ?? '(No subject)',
    body_text: bodyPlain,
    body_html: bodyHtml,
    raw_payload: rawPayload,
  })

  if (error) {
    console.error('Failed to store email:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
