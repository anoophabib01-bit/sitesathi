// Temporary: verify the Edge Function runtime pipeline boots at all.
// Delete after confirming (supabase functions delete _bootcheck --yes)
Deno.serve(async () =>
  new Response(
    JSON.stringify({ ok: true, runtime: 'deno', version: Deno.version.deno }),
    { headers: { 'Content-Type': 'application/json' } },
  )
)
