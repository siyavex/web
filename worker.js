/*
  Cyber — Cloudflare Worker (بديل server.js). يوفّر:
    GET  /api/health      POST /api/otp/send    POST /api/otp/verify    POST /api/url/check

  Secrets / Variables (كلها اختيارية، والخدمة غير المضبوطة تُعطَّل):
    GSB_KEY, VT_KEY
    TWILIO_SID, TWILIO_TOKEN, TWILIO_FROM  (أو TWILIO_MSG_SERVICE)
    OTP_SECRET       نص عشوائي طويل
    ALLOWED_ORIGIN   مثل https://mysite.pages.dev  (الافتراضي *)
  KV binding باسم KV  (مطلوب للرسائل فقط)
*/
const PHONE_RE = /^\+[1-9]\d{7,14}$/;
const OTP_TTL = 300, MAX_TRIES = 3, RESEND_GAP = 30, PER_PHONE_HOUR = 5, PER_IP_HOUR = 20;

const enc = new TextEncoder();
async function sha256(s) {
  const b = await crypto.subtle.digest('SHA-256', enc.encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const tsEq = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

async function hit(env, key, max, ttl) {
  const n = +(await env.KV.get(key) || 0);
  if (n >= max) return false;
  await env.KV.put(key, String(n + 1), { expirationTtl: ttl });
  return true;
}

async function sendSms(env, to, body) {
  const p = new URLSearchParams({ To: to, Body: body });
  if (env.TWILIO_MSG_SERVICE) p.set('MessagingServiceSid', env.TWILIO_MSG_SERVICE); else p.set('From', env.TWILIO_FROM);
  const r = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${env.TWILIO_SID}/Messages.json`, {
    method: 'POST',
    headers: { Authorization: 'Basic ' + btoa(`${env.TWILIO_SID}:${env.TWILIO_TOKEN}`), 'Content-Type': 'application/x-www-form-urlencoded' },
    body: p
  });
  if (!r.ok) throw new Error('twilio');
}

async function safeBrowsing(env, url) {
  if (!env.GSB_KEY) return { checked: false };
  const r = await fetch('https://safebrowsing.googleapis.com/v4/threatMatches:find?key=' + encodeURIComponent(env.GSB_KEY), {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client: { clientId: 'cyber-monitor', clientVersion: '1.0' },
      threatInfo: {
        threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'],
        platformTypes: ['ANY_PLATFORM'], threatEntryTypes: ['URL'], threatEntries: [{ url }]
      }
    })
  });
  if (!r.ok) return { checked: false };
  const d = await r.json();
  return { checked: true, threats: [...new Set((d.matches || []).map(m => m.threatType))] };
}

async function virusTotal(env, url) {
  if (!env.VT_KEY) return { checked: false };
  const H = { 'x-apikey': env.VT_KEY };
  const id = btoa(url).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const stats = j => j && j.data && (j.data.attributes.last_analysis_stats || j.data.attributes.stats);
  const pack = s => s ? { checked: true, malicious: s.malicious, suspicious: s.suspicious, harmless: s.harmless, undetected: s.undetected } : { checked: false };
  let r = await fetch('https://www.virustotal.com/api/v3/urls/' + id, { headers: H });
  if (r.status === 404) {
    const sub = await fetch('https://www.virustotal.com/api/v3/urls', { method: 'POST', headers: { ...H, 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ url }) });
    if (!sub.ok) return { checked: false };
    const aid = (await sub.json()).data.id;
    for (let i = 0; i < 4; i++) {
      await new Promise(x => setTimeout(x, 2500));
      r = await fetch('https://www.virustotal.com/api/v3/analyses/' + aid, { headers: H });
      if (r.ok) { const j = await r.json(); if (j.data.attributes.status === 'completed') return pack(stats(j)); }
    }
    return { checked: false };
  }
  if (!r.ok) return { checked: false };
  return pack(stats(await r.json()));
}

export default {
  async fetch(req, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin'
    };
    const json = (o, c = 200) => new Response(JSON.stringify(o), { status: c, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const path = new URL(req.url).pathname;
    const smsOn = !!(env.KV && env.TWILIO_SID && env.TWILIO_TOKEN && (env.TWILIO_FROM || env.TWILIO_MSG_SERVICE));
    const repOn = !!(env.GSB_KEY || env.VT_KEY);
    if (req.method === 'GET' && path === '/api/health') return json({ ok: true, sms: smsOn, rep: repOn });
    if (req.method !== 'POST') return json({ ok: false }, 404);

    let body;
    try { const t = await req.text(); if (t.length > 4096) return json({ ok: false }, 413); body = JSON.parse(t || '{}'); } catch (e) { return json({ ok: false }, 400); }
    const ip = req.headers.get('CF-Connecting-IP') || '?';

    try {
      if (path === '/api/otp/send') {
        const phone = String(body.phone || '');
        if (!smsOn || !PHONE_RE.test(phone)) return json({ ok: false }, 400);
        const prev = JSON.parse(await env.KV.get('otp:' + phone) || 'null');
        if (prev && Date.now() - prev.sentAt < RESEND_GAP * 1000) return json({ ok: false }, 429);
        if (!(await hit(env, 'rl:p:' + phone, PER_PHONE_HOUR, 3600)) || !(await hit(env, 'rl:i:' + ip, PER_IP_HOUR, 3600))) return json({ ok: false }, 429);
        const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0');
        await sendSms(env, phone, `SIYAVEX: رمز التحقق ${code} — صالح 5 دقائق. لا تشاركه مع أحد.`);
        const h = await sha256(`${phone}:${code}:${env.OTP_SECRET || ''}`);
        await env.KV.put('otp:' + phone, JSON.stringify({ h, exp: Date.now() + OTP_TTL * 1000, tries: 0, sentAt: Date.now() }), { expirationTtl: 600 });
        return json({ ok: true });
      }
      if (path === '/api/otp/verify') {
        const phone = String(body.phone || ''), code = String(body.code || '');
        if (!smsOn || !PHONE_RE.test(phone) || !/^\d{6}$/.test(code)) return json({ ok: false });
        const rec = JSON.parse(await env.KV.get('otp:' + phone) || 'null');
        if (!rec || Date.now() > rec.exp || rec.tries >= MAX_TRIES) return json({ ok: false });
        rec.tries++;
        const good = tsEq(await sha256(`${phone}:${code}:${env.OTP_SECRET || ''}`), rec.h);
        if (good) await env.KV.delete('otp:' + phone);
        else await env.KV.put('otp:' + phone, JSON.stringify(rec), { expirationTtl: 600 });
        return json({ ok: good });
      }
      if (path === '/api/url/check') {
        let target;
        try { target = new URL(String(body.url || '')); } catch (e) { return json({ ok: false }, 400); }
        if (!/^https?:$/.test(target.protocol) || !repOn) return json({ ok: false }, 400);
        if (env.KV && !(await hit(env, 'rl:u:' + ip, 60, 3600))) return json({ ok: false }, 429);
        const [sb, vt] = await Promise.all([
          safeBrowsing(env, target.href).catch(() => ({ checked: false })),
          virusTotal(env, target.href).catch(() => ({ checked: false }))
        ]);
        return json({ ok: true, safeBrowsing: sb, virustotal: vt });
      }
    } catch (e) { return json({ ok: false }, 500); }
    return json({ ok: false }, 404);
  }
};
