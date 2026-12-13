import fs from 'fs';
import path from 'path';
import { cache } from 'react';
import { DEFAULT_CONTENT } from './defaults';

// ---------------------------------------------------------------------------
// Storage: Upstash Redis (REST, free on Vercel) when env vars exist,
// otherwise a local JSON file (.data/store.json) for development.
// On Vercel the file system is read-only, so Redis is REQUIRED there
// for admin-panel changes to be saved.
// ---------------------------------------------------------------------------

const URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const hasRedis = Boolean(URL && TOKEN);

async function redis(args) {
  const res = await fetch(URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(args),
    cache: 'no-store',
  });
  const json = await res.json();
  if (json.error) throw new Error(json.error);
  return json.result;
}

const FILE = path.join(process.cwd(), '.data', 'store.json');

function readFile() {
  try {
    return JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } catch {
    return {};
  }
}

function writeFile(obj) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(obj));
}

function flatToObject(flat) {
  const out = {};
  if (!Array.isArray(flat)) return out;
  for (let i = 0; i < flat.length; i += 2) out[flat[i]] = flat[i + 1];
  return out;
}

// ---------------------------- content --------------------------------------

function mergeContent(stored) {
  const base = structuredClone(DEFAULT_CONTENT);
  if (!stored || typeof stored !== 'object') return base;
  return {
    ...base,
    ...stored,
    settings: { ...base.settings, ...(stored.settings || {}) },
  };
}

export const getContent = cache(async () => {
  let stored = null;
  try {
    if (hasRedis) {
      const raw = await redis(['GET', 'ws:content']);
      stored = raw ? JSON.parse(raw) : null;
    } else {
      stored = readFile().content || null;
    }
  } catch (e) {
    console.error('getContent failed:', e);
  }
  return mergeContent(stored);
});

export async function saveContent(content) {
  if (hasRedis) {
    await redis(['SET', 'ws:content', JSON.stringify(content)]);
  } else {
    const f = readFile();
    f.content = content;
    writeFile(f);
  }
}

export async function resetContent() {
  if (hasRedis) {
    await redis(['DEL', 'ws:content']);
  } else {
    const f = readFile();
    delete f.content;
    writeFile(f);
  }
  return structuredClone(DEFAULT_CONTENT);
}

// ----------------------------- leads ---------------------------------------

export async function addLead(lead) {
  if (hasRedis) {
    await redis(['HSET', 'ws:leads', lead.id, JSON.stringify(lead)]);
  } else {
    const f = readFile();
    f.leads = f.leads || {};
    f.leads[lead.id] = lead;
    writeFile(f);
  }
}

export async function getLeads() {
  let list = [];
  if (hasRedis) {
    const flat = await redis(['HGETALL', 'ws:leads']);
    const obj = flatToObject(flat);
    list = Object.values(obj).map((v) => {
      try {
        return JSON.parse(v);
      } catch {
        return null;
      }
    });
  } else {
    list = Object.values(readFile().leads || {});
  }
  return list.filter(Boolean).sort((a, b) => b.createdAt - a.createdAt);
}

export async function updateLead(id, patch) {
  if (hasRedis) {
    const raw = await redis(['HGET', 'ws:leads', id]);
    if (!raw) return;
    const lead = { ...JSON.parse(raw), ...patch };
    await redis(['HSET', 'ws:leads', id, JSON.stringify(lead)]);
  } else {
    const f = readFile();
    if (f.leads?.[id]) {
      f.leads[id] = { ...f.leads[id], ...patch };
      writeFile(f);
    }
  }
}

export async function deleteLead(id) {
  if (hasRedis) {
    await redis(['HDEL', 'ws:leads', id]);
  } else {
    const f = readFile();
    if (f.leads) delete f.leads[id];
    writeFile(f);
  }
}

// ----------------------------- stats ---------------------------------------

export async function incStat(field) {
  try {
    if (hasRedis) {
      await redis(['HINCRBY', 'ws:stats', field, 1]);
    } else {
      const f = readFile();
      f.stats = f.stats || {};
      f.stats[field] = (Number(f.stats[field]) || 0) + 1;
      writeFile(f);
    }
  } catch (e) {
    // stats are best-effort; never break the page because of them
    console.error('incStat failed:', e?.message);
  }
}

export async function getStats() {
  try {
    if (hasRedis) {
      const obj = flatToObject(await redis(['HGETALL', 'ws:stats']));
      const out = {};
      for (const k of Object.keys(obj)) out[k] = Number(obj[k]) || 0;
      return out;
    }
    return readFile().stats || {};
  } catch {
    return {};
  }
}

// ----------------------------- images --------------------------------------

export async function saveImage(id, dataUrl) {
  const createdAt = Date.now();
  if (hasRedis) {
    await redis(['SET', `ws:img:${id}`, dataUrl]);
    await redis(['HSET', 'ws:imgmeta', id, String(createdAt)]).catch(() => {});
  } else {
    const f = readFile();
    f.images = f.images || {};
    f.images[id] = dataUrl;
    f.imgmeta = f.imgmeta || {};
    f.imgmeta[id] = createdAt;
    writeFile(f);
  }
}

export async function getImage(id) {
  if (hasRedis) return redis(['GET', `ws:img:${id}`]);
  return readFile().images?.[id] || null;
}

// ----------------------------- storage usage -------------------------------

// Runs many Redis commands in one HTTP request (Upstash REST /pipeline).
async function redisPipeline(cmds) {
  if (!cmds.length) return [];
  const res = await fetch(`${URL.replace(/\/$/, '')}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
    cache: 'no-store',
  });
  const json = await res.json();
  if (!Array.isArray(json)) throw new Error(json?.error || 'Redis pipeline failed');
  return json.map((r) => {
    if (r.error) throw new Error(r.error);
    return r.result;
  });
}

const byteLen = (s) => (typeof s === 'string' ? Buffer.byteLength(s) : 0);

// Every stored image: [{ id, bytes, createdAt }] (biggest first)
export async function listImages() {
  if (hasRedis) {
    const keys = [];
    let cursor = '0';
    do {
      const r = await redis(['SCAN', cursor, 'MATCH', 'ws:img:*', 'COUNT', 200]);
      cursor = String(r[0]);
      keys.push(...r[1]);
    } while (cursor !== '0');
    const sizes = await redisPipeline(keys.map((k) => ['STRLEN', k]));
    const meta = flatToObject(await redis(['HGETALL', 'ws:imgmeta']).catch(() => []));
    return keys
      .map((k, i) => {
        const id = k.slice('ws:img:'.length);
        return { id, bytes: Number(sizes[i]) || 0, createdAt: Number(meta[id]) || 0 };
      })
      .sort((a, b) => b.bytes - a.bytes);
  }
  const f = readFile();
  return Object.entries(f.images || {})
    .map(([id, v]) => ({ id, bytes: byteLen(v), createdAt: Number(f.imgmeta?.[id]) || 0 }))
    .sort((a, b) => b.bytes - a.bytes);
}

export async function deleteImages(ids) {
  const clean = ids.filter((id) => /^img_[a-z0-9]+$/i.test(id));
  if (!clean.length) return 0;
  if (hasRedis) {
    await redisPipeline([
      ...clean.map((id) => ['DEL', `ws:img:${id}`]),
      ['HDEL', 'ws:imgmeta', ...clean],
    ]);
  } else {
    const f = readFile();
    for (const id of clean) {
      if (f.images) delete f.images[id];
      if (f.imgmeta) delete f.imgmeta[id];
    }
    writeFile(f);
  }
  return clean.length;
}

// Bytes used by this app's data (content, leads, stats, images).
export async function getUsage() {
  const images = await listImages();
  const imageBytes = images.reduce((a, i) => a + i.bytes, 0);
  let content = 0;
  let leads = 0;
  let stats = 0;
  if (hasRedis) {
    const r = await redisPipeline([
      ['STRLEN', 'ws:content'],
      ['HGETALL', 'ws:leads'],
      ['HGETALL', 'ws:stats'],
    ]);
    content = Number(r[0]) || 0;
    leads = (r[1] || []).reduce((a, s) => a + byteLen(s), 0);
    stats = (r[2] || []).reduce((a, s) => a + byteLen(s), 0);
  } else {
    const f = readFile();
    content = byteLen(JSON.stringify(f.content || ''));
    leads = byteLen(JSON.stringify(f.leads || {}));
    stats = byteLen(JSON.stringify(f.stats || {}));
  }
  return {
    images,
    imageCount: images.length,
    bytes: { content, leads, stats, images: imageBytes, total: content + leads + stats + imageBytes },
  };
}








// import fs from 'fs';
// import path from 'path';
// import { cache } from 'react';
// import { DEFAULT_CONTENT } from './defaults';

// // ---------------------------------------------------------------------------
// // Storage: Upstash Redis (REST, free on Vercel) when env vars exist,
// // otherwise a local JSON file (.data/store.json) for development.
// // On Vercel the file system is read-only, so Redis is REQUIRED there
// // for admin-panel changes to be saved.
// // ---------------------------------------------------------------------------

// const URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
// const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

// export const hasRedis = Boolean(URL && TOKEN);

// async function redis(args) {
//   const res = await fetch(URL, {
//     method: 'POST',
//     headers: {
//       Authorization: `Bearer ${TOKEN}`,
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(args),
//     cache: 'no-store',
//   });
//   const json = await res.json();
//   if (json.error) throw new Error(json.error);
//   return json.result;
// }

// const FILE = path.join(process.cwd(), '.data', 'store.json');

// function readFile() {
//   try {
//     return JSON.parse(fs.readFileSync(FILE, 'utf8'));
//   } catch {
//     return {};
//   }
// }

// function writeFile(obj) {
//   fs.mkdirSync(path.dirname(FILE), { recursive: true });
//   fs.writeFileSync(FILE, JSON.stringify(obj));
// }

// function flatToObject(flat) {
//   const out = {};
//   if (!Array.isArray(flat)) return out;
//   for (let i = 0; i < flat.length; i += 2) out[flat[i]] = flat[i + 1];
//   return out;
// }

// // ---------------------------- content --------------------------------------

// function mergeContent(stored) {
//   const base = structuredClone(DEFAULT_CONTENT);
//   if (!stored || typeof stored !== 'object') return base;
//   return {
//     ...base,
//     ...stored,
//     settings: { ...base.settings, ...(stored.settings || {}) },
//   };
// }

// export const getContent = cache(async () => {
//   let stored = null;
//   try {
//     if (hasRedis) {
//       const raw = await redis(['GET', 'ws:content']);
//       stored = raw ? JSON.parse(raw) : null;
//     } else {
//       stored = readFile().content || null;
//     }
//   } catch (e) {
//     console.error('getContent failed:', e);
//   }
//   return mergeContent(stored);
// });

// export async function saveContent(content) {
//   if (hasRedis) {
//     await redis(['SET', 'ws:content', JSON.stringify(content)]);
//   } else {
//     const f = readFile();
//     f.content = content;
//     writeFile(f);
//   }
// }

// export async function resetContent() {
//   if (hasRedis) {
//     await redis(['DEL', 'ws:content']);
//   } else {
//     const f = readFile();
//     delete f.content;
//     writeFile(f);
//   }
//   return structuredClone(DEFAULT_CONTENT);
// }

// // ----------------------------- leads ---------------------------------------

// export async function addLead(lead) {
//   if (hasRedis) {
//     await redis(['HSET', 'ws:leads', lead.id, JSON.stringify(lead)]);
//   } else {
//     const f = readFile();
//     f.leads = f.leads || {};
//     f.leads[lead.id] = lead;
//     writeFile(f);
//   }
// }

// export async function getLeads() {
//   let list = [];
//   if (hasRedis) {
//     const flat = await redis(['HGETALL', 'ws:leads']);
//     const obj = flatToObject(flat);
//     list = Object.values(obj).map((v) => {
//       try {
//         return JSON.parse(v);
//       } catch {
//         return null;
//       }
//     });
//   } else {
//     list = Object.values(readFile().leads || {});
//   }
//   return list.filter(Boolean).sort((a, b) => b.createdAt - a.createdAt);
// }

// export async function updateLead(id, patch) {
//   if (hasRedis) {
//     const raw = await redis(['HGET', 'ws:leads', id]);
//     if (!raw) return;
//     const lead = { ...JSON.parse(raw), ...patch };
//     await redis(['HSET', 'ws:leads', id, JSON.stringify(lead)]);
//   } else {
//     const f = readFile();
//     if (f.leads?.[id]) {
//       f.leads[id] = { ...f.leads[id], ...patch };
//       writeFile(f);
//     }
//   }
// }

// export async function deleteLead(id) {
//   if (hasRedis) {
//     await redis(['HDEL', 'ws:leads', id]);
//   } else {
//     const f = readFile();
//     if (f.leads) delete f.leads[id];
//     writeFile(f);
//   }
// }

// // ----------------------------- stats ---------------------------------------

// export async function incStat(field) {
//   try {
//     if (hasRedis) {
//       await redis(['HINCRBY', 'ws:stats', field, 1]);
//     } else {
//       const f = readFile();
//       f.stats = f.stats || {};
//       f.stats[field] = (Number(f.stats[field]) || 0) + 1;
//       writeFile(f);
//     }
//   } catch (e) {
//     // stats are best-effort; never break the page because of them
//     console.error('incStat failed:', e?.message);
//   }
// }

// export async function getStats() {
//   try {
//     if (hasRedis) {
//       const obj = flatToObject(await redis(['HGETALL', 'ws:stats']));
//       const out = {};
//       for (const k of Object.keys(obj)) out[k] = Number(obj[k]) || 0;
//       return out;
//     }
//     return readFile().stats || {};
//   } catch {
//     return {};
//   }
// }

// // ----------------------------- images --------------------------------------

// export async function saveImage(id, dataUrl) {
//   if (hasRedis) {
//     await redis(['SET', `ws:img:${id}`, dataUrl]);
//   } else {
//     const f = readFile();
//     f.images = f.images || {};
//     f.images[id] = dataUrl;
//     writeFile(f);
//   }
// }

// export async function getImage(id) {
//   if (hasRedis) return redis(['GET', `ws:img:${id}`]);
//   return readFile().images?.[id] || null;
// }
