import { del, list } from '@vercel/blob';
import { isAdmin, isBlobUrl, json } from './_shared.js';

// Professor only: removes a submission and its files.
export async function POST(request) {
  if (!isAdmin(request)) return json({ error: 'not_admin' }, 403);
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const id = String(b.id || '');
  if (!/^meta\/(mkt|med|bpm|mks)\/[\w.-]+\.json$/.test(id)) return json({ error: 'bad_request' }, 400);
  const { blobs } = await list({ prefix: id, limit: 1 });
  const meta = blobs.find(x => x.pathname === id);
  if (!meta) return json({ ok: true });
  const urls = [meta.url];
  try {
    const r = await (await fetch(meta.url, { cache: 'no-store' })).json();
    for (const f of [r.plan, r.video]) if (f && isBlobUrl(f.url)) urls.push(f.url);
  } catch {}
  await del(urls);
  return json({ ok: true });
}
