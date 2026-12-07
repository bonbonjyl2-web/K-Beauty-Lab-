import { handleUpload } from '@vercel/blob/client';
import { json } from './_shared.js';

// Issues short-lived upload tokens so the browser can send files straight to Vercel Blob.
export async function POST(request) {
  const body = await request.json();
  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        let p = {};
        try { p = JSON.parse(clientPayload || '{}'); } catch {}
        if (!process.env.SUBMIT_CODE || p.code !== process.env.SUBMIT_CODE) throw new Error('bad_code');
        if (!pathname.startsWith('uploads/')) throw new Error('bad_path');
        const plan = p.kind === 'plan';
        return {
          allowedContentTypes: plan ? ['application/pdf'] : ['video/*'],
          maximumSizeInBytes: (plan ? 30 : 500) * 1024 * 1024,
          addRandomSuffix: true
        };
      }
    });
    return json(result);
  } catch (e) {
    return json({ error: e.message === 'bad_code' ? 'bad_code' : 'upload_refused' }, 400);
  }
}
