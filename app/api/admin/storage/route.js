import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdmin } from '@/lib/auth';
import { deleteImages, getContent, getUsage, hasRedis, saveContent } from '@/lib/db';

export const dynamic = 'force-dynamic';

const deny = () => NextResponse.json({ error: 'Login required' }, { status: 401 });

// Storage ki limit. Upstash free plan ke hisaab se default 256 MB.
// Plan alag ho to Vercel env me STORAGE_LIMIT_MB set karo.
function limitBytes() {
  const mb = Number(process.env.STORAGE_LIMIT_MB);
  return (Number.isFinite(mb) && mb > 0 ? mb : 256) * 1024 * 1024;
}

const urlOf = (id) => `/api/img/${id}`;

// Kaunsi image kis website me use ho rahi hai
function usageMap(content) {
  const map = {};
  const add = (url, site) => {
    const m = typeof url === 'string' && url.match(/^\/api\/img\/(img_[a-z0-9]+)$/i);
    if (!m) return;
    (map[m[1]] = map[m[1]] || []).push({ id: site.id, title: site.title });
  };
  for (const w of content.websites) {
    add(w.image, w);
    String(w.gallery || '')
      .split('\n')
      .forEach((l) => add(l.trim(), w));
  }
  return map;
}

export async function GET() {
  if (!isAdmin()) return deny();
  try {
    const [content, usage] = await Promise.all([getContent(), getUsage()]);
    const used = usageMap(content);
    const images = usage.images.map((im) => ({ ...im, usedBy: used[im.id] || [] }));
    return NextResponse.json({
      storage: hasRedis ? 'redis' : 'file',
      onVercel: Boolean(process.env.VERCEL),
      limit: limitBytes(),
      bytes: usage.bytes,
      images,
    });
  } catch (e) {
    return NextResponse.json({ error: 'Storage info nahi mili: ' + String(e?.message || e) }, { status: 500 });
  }
}

// Body: { ids: ['img_..', ...] }  ya  { unused: true }
export async function DELETE(req) {
  if (!isAdmin()) return deny();
  try {
    const body = await req.json().catch(() => ({}));
    const [content, usage] = await Promise.all([getContent(), getUsage()]);
    const used = usageMap(content);

    let ids = [];
    if (body.unused === true) {
      ids = usage.images.filter((im) => !used[im.id]).map((im) => im.id);
    } else if (Array.isArray(body.ids)) {
      const known = new Set(usage.images.map((im) => im.id));
      ids = body.ids.map(String).filter((id) => known.has(id));
    }
    if (!ids.length) return NextResponse.json({ ok: true, deleted: 0, freed: 0 });

    // Jo websites in images ko use kar rahi thi, unse link hata do (toot-ti image na dikhe)
    const gone = new Set(ids.map(urlOf));
    let touched = false;
    const websites = content.websites.map((w) => {
      let next = w;
      if (gone.has(w.image)) next = { ...next, image: '' };
      const gal = String(w.gallery || '').split('\n');
      if (gal.some((l) => gone.has(l.trim()))) {
        next = { ...next, gallery: gal.filter((l) => !gone.has(l.trim())).join('\n') };
      }
      if (next !== w) touched = true;
      return next;
    });
    if (touched) await saveContent({ ...content, websites });

    const freed = usage.images.filter((im) => ids.includes(im.id)).reduce((a, im) => a + im.bytes, 0);
    const deleted = await deleteImages(ids);
    revalidatePath('/', 'layout');
    return NextResponse.json({ ok: true, deleted, freed, contentChanged: touched });
  } catch (e) {
    return NextResponse.json({ error: 'Delete failed: ' + String(e?.message || e) }, { status: 500 });
  }
}
