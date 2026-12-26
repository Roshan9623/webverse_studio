import { slugify, uid } from './util';
import { DEFAULT_CONTENT } from './defaults';

const str = (v, max = 5000) => (typeof v === 'string' ? v.slice(0, max) : v == null ? '' : String(v).slice(0, max));
const num = (v) => {
  if (v === '' || v === null || v === undefined) return '';
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : '';
};
const bool = (v) => v === true || v === 'true';

function uniqueSlug(base, used) {
  let s = slugify(base) || 'item';
  let out = s;
  let i = 2;
  while (used.has(out)) out = `${s}-${i++}`;
  used.add(out);
  return out;
}

// Validates + normalises content coming from the admin panel / import.
export function sanitizeContent(input) {
  if (!input || typeof input !== 'object') throw new Error('Invalid data');
  const d = DEFAULT_CONTENT;
  const out = {};

  // settings: keep only known keys (plus stats array)
  const s = input.settings && typeof input.settings === 'object' ? input.settings : {};
  out.settings = {};
  for (const key of Object.keys(d.settings)) {
    if (key === 'stats') {
      const arr = Array.isArray(s.stats) ? s.stats : d.settings.stats;
      out.settings.stats = arr.slice(0, 8).map((x) => ({ value: str(x?.value, 20), label: str(x?.label, 40) }));
    } else if (typeof d.settings[key] === 'boolean') {
      out.settings[key] = bool(s[key] ?? d.settings[key]);
    } else {
      out.settings[key] = str(s[key] ?? d.settings[key], 1000);
    }
  }

  // Meta Pixel ID sirf digits hoti hai (script me jati hai, isliye strict rakha hai)
  out.settings.metaPixelId = String(out.settings.metaPixelId || '').replace(/\D/g, '').slice(0, 20);

  const cats = Array.isArray(input.categories) ? input.categories : [];
  const usedCat = new Set();
  out.categories = cats.slice(0, 50).map((c) => ({
    id: uniqueSlug(c?.id || c?.name, usedCat),
    name: str(c?.name, 40) || 'Category',
    emoji: str(c?.emoji, 8),
  }));

  const sites = Array.isArray(input.websites) ? input.websites : [];
  const usedSlug = new Set();
  out.websites = sites.slice(0, 500).map((w) => ({
    id: str(w?.id, 40) || uid('w'),
    slug: uniqueSlug(w?.slug || w?.title, usedSlug),
    title: str(w?.title, 120) || 'Untitled Website',
    category: str(w?.category, 60),
    shortDesc: str(w?.shortDesc, 300),
    description: str(w?.description, 8000),
    image: str(w?.image, 600),
    gallery: str(w?.gallery, 3000),
    demoUrl: str(w?.demoUrl, 400),
    buyEnabled: bool(w?.buyEnabled),
    buyPrice: num(w?.buyPrice),
    oldPrice: num(w?.oldPrice),
    rentEnabled: bool(w?.rentEnabled),
    rentPrice: num(w?.rentPrice),
    rentPeriod: str(w?.rentPeriod, 20) || '/month',
    features: str(w?.features, 3000),
    techStack: str(w?.techStack, 300),
    tags: str(w?.tags, 300),
    deliveryTime: str(w?.deliveryTime, 60),
    badge: str(w?.badge, 20),
    featured: bool(w?.featured),
    visible: w?.visible === undefined ? true : bool(w.visible),
    status: w?.status === 'sold' ? 'sold' : 'available',
    createdAt: Number(w?.createdAt) || Date.now(),
  }));

  const pols = Array.isArray(input.policies) ? input.policies : [];
  const usedPol = new Set();
  out.policies = pols.slice(0, 30).map((p) => ({
    slug: uniqueSlug(p?.slug || p?.title, usedPol),
    title: str(p?.title, 100) || 'Policy',
    visible: p?.visible === undefined ? true : bool(p.visible),
    content: str(p?.content, 30000),
  }));

  const list = (arr, fields, max) =>
    (Array.isArray(arr) ? arr : []).slice(0, max).map((x) => {
      const o = {};
      for (const [k, len] of Object.entries(fields)) o[k] = str(x?.[k], len);
      return o;
    });

  out.services = list(input.services, { icon: 8, title: 80, desc: 400 }, 24);
  out.steps = list(input.steps, { title: 80, desc: 400 }, 12);
  out.faqs = list(input.faqs, { q: 300, a: 1500 }, 40);
  out.testimonials = list(input.testimonials, { name: 60, role: 60, text: 600 }, 30).map((t, i) => ({
    ...t,
    rating: Math.min(5, Math.max(1, Number(input.testimonials?.[i]?.rating) || 5)),
  }));

  return out;
}








// import { slugify, uid } from './util';
// import { DEFAULT_CONTENT } from './defaults';

// const str = (v, max = 5000) => (typeof v === 'string' ? v.slice(0, max) : v == null ? '' : String(v).slice(0, max));
// const num = (v) => {
//   if (v === '' || v === null || v === undefined) return '';
//   const n = Number(v);
//   return Number.isFinite(n) && n >= 0 ? n : '';
// };
// const bool = (v) => v === true || v === 'true';

// function uniqueSlug(base, used) {
//   let s = slugify(base) || 'item';
//   let out = s;
//   let i = 2;
//   while (used.has(out)) out = `${s}-${i++}`;
//   used.add(out);
//   return out;
// }

// // Validates + normalises content coming from the admin panel / import.
// export function sanitizeContent(input) {
//   if (!input || typeof input !== 'object') throw new Error('Invalid data');
//   const d = DEFAULT_CONTENT;
//   const out = {};

//   // settings: keep only known keys (plus stats array)
//   const s = input.settings && typeof input.settings === 'object' ? input.settings : {};
//   out.settings = {};
//   for (const key of Object.keys(d.settings)) {
//     if (key === 'stats') {
//       const arr = Array.isArray(s.stats) ? s.stats : d.settings.stats;
//       out.settings.stats = arr.slice(0, 8).map((x) => ({ value: str(x?.value, 20), label: str(x?.label, 40) }));
//     } else if (typeof d.settings[key] === 'boolean') {
//       out.settings[key] = bool(s[key] ?? d.settings[key]);
//     } else {
//       out.settings[key] = str(s[key] ?? d.settings[key], 1000);
//     }
//   }

//   const cats = Array.isArray(input.categories) ? input.categories : [];
//   const usedCat = new Set();
//   out.categories = cats.slice(0, 50).map((c) => ({
//     id: uniqueSlug(c?.id || c?.name, usedCat),
//     name: str(c?.name, 40) || 'Category',
//     emoji: str(c?.emoji, 8),
//   }));

//   const sites = Array.isArray(input.websites) ? input.websites : [];
//   const usedSlug = new Set();
//   out.websites = sites.slice(0, 500).map((w) => ({
//     id: str(w?.id, 40) || uid('w'),
//     slug: uniqueSlug(w?.slug || w?.title, usedSlug),
//     title: str(w?.title, 120) || 'Untitled Website',
//     category: str(w?.category, 60),
//     shortDesc: str(w?.shortDesc, 300),
//     description: str(w?.description, 8000),
//     image: str(w?.image, 600),
//     gallery: str(w?.gallery, 3000),
//     demoUrl: str(w?.demoUrl, 400),
//     buyEnabled: bool(w?.buyEnabled),
//     buyPrice: num(w?.buyPrice),
//     oldPrice: num(w?.oldPrice),
//     rentEnabled: bool(w?.rentEnabled),
//     rentPrice: num(w?.rentPrice),
//     rentPeriod: str(w?.rentPeriod, 20) || '/month',
//     features: str(w?.features, 3000),
//     techStack: str(w?.techStack, 300),
//     tags: str(w?.tags, 300),
//     deliveryTime: str(w?.deliveryTime, 60),
//     badge: str(w?.badge, 20),
//     featured: bool(w?.featured),
//     visible: w?.visible === undefined ? true : bool(w.visible),
//     status: w?.status === 'sold' ? 'sold' : 'available',
//     createdAt: Number(w?.createdAt) || Date.now(),
//   }));

//   const pols = Array.isArray(input.policies) ? input.policies : [];
//   const usedPol = new Set();
//   out.policies = pols.slice(0, 30).map((p) => ({
//     slug: uniqueSlug(p?.slug || p?.title, usedPol),
//     title: str(p?.title, 100) || 'Policy',
//     visible: p?.visible === undefined ? true : bool(p.visible),
//     content: str(p?.content, 30000),
//   }));

//   const list = (arr, fields, max) =>
//     (Array.isArray(arr) ? arr : []).slice(0, max).map((x) => {
//       const o = {};
//       for (const [k, len] of Object.entries(fields)) o[k] = str(x?.[k], len);
//       return o;
//     });

//   out.services = list(input.services, { icon: 8, title: 80, desc: 400 }, 24);
//   out.steps = list(input.steps, { title: 80, desc: 400 }, 12);
//   out.faqs = list(input.faqs, { q: 300, a: 1500 }, 40);
//   out.testimonials = list(input.testimonials, { name: 60, role: 60, text: 600 }, 30).map((t, i) => ({
//     ...t,
//     rating: Math.min(5, Math.max(1, Number(input.testimonials?.[i]?.rating) || 5)),
//   }));

//   return out;
// }
