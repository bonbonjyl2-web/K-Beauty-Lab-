export const COURSES = ['mkt', 'med', 'bpm', 'mks'];
export const isBlobUrl = u => {
  try { const x = new URL(u); return x.protocol === 'https:' && x.hostname.endsWith('.public.blob.vercel-storage.com'); }
  catch { return false; }
};
export const isAdmin = request => {
  const pw = process.env.ADMIN_PASSWORD;
  return !!pw && request.headers.get('x-admin') === pw;
};
export const clean = (v, n) => String(v ?? '').trim().slice(0, n);
export const json = (data, status = 200) => Response.json(data, { status, headers: { 'cache-control': 'no-store' } });
