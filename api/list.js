import { list } from '@vercel/blob';
import { COURSES, isAdmin, json } from './_shared.js';

// Returns a course's submissions. Student ID numbers are only included for the professor.
export async function GET(request) {
  const course = new URL(request.url).searchParams.get('course');
  if (!COURSES.includes(course)) return json({ error: 'bad_course' }, 400);
  const admin = isAdmin(request);
  const { blobs } = await list({ prefix: `meta/${course}/`, limit: 1000 });
  const items = await Promise.all(blobs.map(async b => {
    try {
      const r = await (await fetch(b.url, { cache: 'no-store' })).json();
      const out = { id: b.pathname, name: r.name, title: r.title, desc: r.desc, link: r.link, plan: r.plan, video: r.video, at: r.at };
      if (admin) out.no = r.no;
      return out;
    } catch { return null; }
  }));
  return json({ admin, items: items.filter(Boolean).sort((a, b) => b.at - a.at) });
}
