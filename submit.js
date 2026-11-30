import { put } from '@vercel/blob';
import { COURSES, isBlobUrl, clean, json } from './_shared.js';

// Saves one submission's details as a small JSON file next to the uploaded files.
export async function POST(request) {
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  if (!process.env.SUBMIT_CODE || b.code !== process.env.SUBMIT_CODE) return json({ error: 'bad_code' }, 403);
  if (!COURSES.includes(b.course)) return json({ error: 'bad_course' }, 400);
  const name = clean(b.name, 40), title = clean(b.title, 80);
  if (!name || !title) return json({ error: 'missing' }, 400);
  const link = clean(b.link, 500);
  if (link && !link.startsWith('https://')) return json({ error: 'bad_link' }, 400);
  const file = f => (f && isBlobUrl(f.url)) ? { url: f.url, name: clean(f.name, 120) } : null;
  const plan = file(b.plan), video = file(b.video);
  if (!plan && !video && !link) return json({ error: 'missing' }, 400);
  const record = {
    course: b.course, name, no: clean(b.no, 30), title, desc: clean(b.desc, 160),
    link, plan, video, at: Date.now()
  };
  await put(`meta/${b.course}/${record.at}.json`, JSON.stringify(record), {
    access: 'public', contentType: 'application/json', addRandomSuffix: true
  });
  return json({ ok: true });
}
