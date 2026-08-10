import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { createClient } from 'npm:@supabase/supabase-js@2'

const GRAPH_VERSION = 'v26.0'

function seoulDate(iso: string): string {
  const d = new Date(iso)
  // Convert to Asia/Seoul (UTC+9) and take the date part
  const seoul = new Date(d.getTime() + 9 * 60 * 60 * 1000)
  return seoul.toISOString().slice(0, 10)
}

function firstTitleLine(message?: string | null): string | null {
  if (!message) return null
  for (const raw of message.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    return line.startsWith('■') ? line : null
  }
  return null
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })

  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405)
  }

  const syncSecret = Deno.env.get('FACEBOOK_SYNC_SECRET')
  const provided = req.headers.get('x-sync-secret')
  if (!syncSecret || !provided || provided !== syncSecret) {
    return json({ error: 'Unauthorized' }, 401)
  }

  const pageId = Deno.env.get('FACEBOOK_PAGE_ID')
  const token = Deno.env.get('FACEBOOK_PAGE_ACCESS_TOKEN')
  if (!pageId || !token) {
    return json({ error: 'Facebook credentials not configured' }, 500)
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )

  try {
    const url = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${pageId}/posts`)
    url.searchParams.set('fields', 'id,message,created_time,permalink_url')
    url.searchParams.set('limit', '50')
    url.searchParams.set('access_token', token)

    const res = await fetch(url.toString())
    if (!res.ok) {
      const text = await res.text()
      console.error('Graph API error', res.status, text)
      return json({ error: 'Facebook API request failed', status: res.status }, 502)
    }

    const payload = await res.json()
    const posts: Array<Record<string, string>> = payload.data ?? []

    let fetched = 0
    let matched = 0
    let skipped = 0
    let inserted = 0
    let failed = 0

    for (const post of posts) {
      fetched++
      const title = firstTitleLine(post.message)
      if (!title || !post.permalink_url) {
        skipped++
        continue
      }
      matched++

      const { data: existing, error: selErr } = await supabase
        .from('news')
        .select('id')
        .eq('source_url', post.permalink_url)
        .maybeSingle()

      if (selErr) {
        console.error('lookup failed', selErr.message)
        failed++
        continue
      }
      if (existing) {
        skipped++
        continue
      }

      const { error: insErr } = await supabase.from('news').insert({
        title,
        summary: 'Facebook 원본 게시물을 확인해 주세요.',
        content: '',
        content_points: [],
        thumbnail_url: null,
        topic: 'generative_ai',
        difficulty: '입문',
        published_at: seoulDate(post.created_time),
        read_time_minutes: 1,
        source_name: 'KAEC Facebook',
        source_url: post.permalink_url,
        kaec_comment_importance: '',
        kaec_comment_impact: '',
        kaec_comment_action: '',
        display_tab: 'ceo_column',
        source_type: 'kaec_pick',
      })

      if (insErr) {
        console.error('insert failed', insErr.message)
        failed++
        continue
      }
      inserted++
    }

    return json({ success: true, fetched, matched, inserted, skipped, failed })
  } catch (error) {
    console.error('sync-facebook-ceo error', error)
    return json({ error: error instanceof Error ? error.message : 'Unknown error' }, 500)
  }
})
