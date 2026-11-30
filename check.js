import { isAdmin, json } from './_shared.js';
export async function GET(request) { return json({ admin: isAdmin(request) }); }
