// sms-relay — GoTrue "Custom" SMS provider → MSG91 OTP flow.
//
// Supabase phone sign-in (dashboard: Authentication → Phone → Provider "Custom")
// POSTs { to, provider_message, token } to this function when it needs to send
// an OTP. We forward it to MSG91's OTP template API.
//
// Deploy:  supabase functions deploy sms-relay --no-verify-jwt
// Secrets: supabase secrets set SMS_API_KEY SMS_FLOW_ID SMS_SENDER_ID SMS_ENTITY_ID
//
// Note: deployed with --no-verify-jwt because GoTrue calls this without a
// Supabase Authorization header. Shape validation below (E.164 phone +
// 4–8 digit code) plus MSG91's own DLT/flow limits keep it spam-safe for
// launch; revisit before heavy traffic.

const MSG91_OTP_URL = 'https://control.msg91.com/api/flow/template'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'content-type',
      },
    })
  }
  if (req.method !== 'POST') return new Response('POST only', { status: 405 })

  const apiKey = Deno.env.get('SMS_API_KEY')
  const flowId = Deno.env.get('SMS_FLOW_ID')
  const senderId = Deno.env.get('SMS_SENDER_ID')
  const entityId = Deno.env.get('SMS_ENTITY_ID')
  if (!apiKey || !flowId || !senderId || !entityId) {
    return new Response(
      JSON.stringify({ error: 'sms-relay not configured — set SMS_API_KEY, SMS_FLOW_ID, SMS_SENDER_ID, SMS_ENTITY_ID' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    )
  }

  let body: any
  try {
    body = await req.json()
  } catch {
    return new Response('invalid json', { status: 400 })
  }

  // GoTrue custom-SMS payload: { to: '+91…', provider_message: '…', token: '123456' }
  const phone = String(body?.to || '').replace(/[^+\d]/g, '')
  const code = String(body?.token || '')
  if (!/^\+\d{8,15}$/.test(phone)) return new Response('bad phone', { status: 400 })
  if (!/^\d{4,8}$/.test(code)) return new Response('bad otp token', { status: 400 })

  const res = await fetch(MSG91_OTP_URL, {
    method: 'POST',
    headers: { authkey: apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      template_type: 'otp',
      flow_id: flowId,
      mobile: phone,
      auth_code: code,
      sender_id: senderId,
      entity_id: entityId,
    }),
  })
  const out: any = await res.json().catch(() => ({}))

  if (!res.ok || out.success === false) {
    return new Response(
      JSON.stringify({ error: out.error || out.message || 'MSG91 rejected OTP send', detail: out }),
      { status: 502, headers: { 'Content-Type': 'application/json' } },
    )
  }
  return new Response(
    JSON.stringify({ sent: true, flow_message_id: out.flow_message_id || null }),
    { headers: { 'Content-Type': 'application/json' } },
  )
})
