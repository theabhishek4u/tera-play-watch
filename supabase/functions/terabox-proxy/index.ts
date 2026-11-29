const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, range, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Content-Type, Accept-Ranges',
};

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function getTeraBoxCookie(): string {
  const raw = Deno.env.get('TERABOX_NDUS') || '';
  let ndus = raw.trim().replace(/^['"]|['"]$/g, '');
  if (ndus.toLowerCase().startsWith('ndus=')) ndus = ndus.slice(5);
  ndus = ndus.split(';')[0].trim();
  return ndus ? `ndus=${ndus}; lang=en;` : 'lang=en;';
}

const ALLOWED_HOST_PARTS = ['terabox', '1024tera', 'freeterabox', 'teraboxcdn', 'dubox', 'nephobox', 'mirrobox', '4funbox', 'momerybox', 'tibibox'];
function isTeraBoxHost(host: string): boolean {
  const h = host.toLowerCase();
  return ALLOWED_HOST_PARTS.some((p) => h.includes(p));
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const dlink = url.searchParams.get('dlink');

    if (!dlink) {
      return new Response('Missing dlink parameter', { status: 400, headers: corsHeaders });
    }

    const decoded = decodeURIComponent(dlink);
    let target: URL;
    try { target = new URL(decoded); } catch {
      return new Response('Invalid URL', { status: 400, headers: corsHeaders });
    }
    if (target.protocol !== 'https:' || !isTeraBoxHost(target.hostname)) {
      return new Response('Host not allowed', { status: 403, headers: corsHeaders });
    }
    const mode = url.searchParams.get('mode');
    console.log('Proxying', mode || 'file', target.hostname);

    if (mode === 'download') {
      const upstream = await fetch(target.toString(), {
        headers: { 'User-Agent': UA, 'Referer': 'https://dm.terabox.app/', 'Accept': '*/*' },
      });
      const text = await upstream.text();
      if (!upstream.ok || !text.startsWith('#EXTM3U')) {
        return new Response(JSON.stringify({ error: 'Stream not available' }), {
          status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      const segs = text.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
        .map((l) => new URL(l, target)).filter((u) => u.protocol === 'https:' && isTeraBoxHost(u.hostname));
      const rawName = (url.searchParams.get('name') || 'video').replace(/[^\w.\- ()]+/g, '_');
      const fileName = rawName.replace(/\.[^.]+$/, '') + '.ts';
      const body = new ReadableStream({
        async start(controller) {
          try {
            for (const seg of segs) {
              const r = await fetch(seg.toString(), { headers: { 'User-Agent': UA, 'Referer': 'https://dm.terabox.app/' } });
              if (!r.ok || !r.body) throw new Error(`segment ${r.status}`);
              const reader = r.body.getReader();
              while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                controller.enqueue(value);
              }
            }
            controller.close();
          } catch (e) { controller.error(e); }
        },
      });
      return new Response(body, {
        headers: { ...corsHeaders, 'Content-Type': 'video/mp2t', 'Content-Disposition': `attachment; filename="${fileName}"`, 'Cache-Control': 'no-store' },
      });
    }

    if (mode === 'm3u8') {
      const upstream = await fetch(target.toString(), {
        headers: { 'User-Agent': UA, 'Referer': 'https://dm.terabox.app/', 'Accept': '*/*' },
      });
      const text = await upstream.text();
      if (!upstream.ok || !text.startsWith('#EXTM3U')) {
        console.error('Playlist error:', upstream.status, text.slice(0, 200));
        return new Response(JSON.stringify({ error: 'Stream not available', detail: text.slice(0, 200) }), {
          status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      const self = `${Deno.env.get('SUPABASE_URL')}/functions/v1/terabox-proxy`;
      const rewritten = text.split('\n').map((line) => {
        const l = line.trim();
        if (!l || l.startsWith('#')) return line;
        const abs = new URL(l, target).toString();
        return `${self}?dlink=${encodeURIComponent(abs)}`;
      }).join('\n');
      return new Response(rewritten, {
        headers: { ...corsHeaders, 'Content-Type': 'application/vnd.apple.mpegurl', 'Cache-Control': 'no-store' },
      });
    }

    // Forward range header for seeking support
    const headers: Record<string, string> = {
      'User-Agent': UA,
      'Cookie': getTeraBoxCookie(),
      'Referer': 'https://www.terabox.com/',
      'Origin': 'https://www.terabox.com',
      'Accept': '*/*',
      'Accept-Language': 'en-US,en;q=0.9',
    };

    const rangeHeader = req.headers.get('range');
    if (rangeHeader) {
      headers['Range'] = rangeHeader;
    }

    const res = await fetch(decoded, {
      headers,
      redirect: 'follow',
    });

    if (!res.ok && res.status !== 206) {
      console.error('Upstream error:', res.status, res.statusText);
      return new Response(JSON.stringify({ error: `Upstream returned ${res.status}` }), {
        status: res.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const responseHeaders: Record<string, string> = { ...corsHeaders };
    
    const ct = res.headers.get('content-type');
    if (ct) responseHeaders['Content-Type'] = ct;
    else responseHeaders['Content-Type'] = 'video/mp4';
    
    const cl = res.headers.get('content-length');
    if (cl) responseHeaders['Content-Length'] = cl;
    
    const cr = res.headers.get('content-range');
    if (cr) responseHeaders['Content-Range'] = cr;
    
    const ar = res.headers.get('accept-ranges');
    if (ar) responseHeaders['Accept-Ranges'] = ar;
    else responseHeaders['Accept-Ranges'] = 'bytes';

    return new Response(res.body, {
      status: res.status,
      headers: responseHeaders,
    });

  } catch (error) {
    console.error('Proxy error:', error);
    return new Response(JSON.stringify({ error: 'Proxy failed' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
