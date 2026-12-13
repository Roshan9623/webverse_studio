'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';

export function fmt(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`;
}

export default function StorageAdmin({ dirty, onContentChanged }) {
  const [info, setInfo] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [picked, setPicked] = useState(() => new Set());
  const [onlyUnused, setOnlyUnused] = useState(false);

  const load = useCallback(async () => {
    setErr('');
    try {
      const res = await fetch('/api/admin/storage', { cache: 'no-store' });
      if (res.status === 401) return window.location.reload();
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || 'Load failed');
      setInfo(j);
      setPicked(new Set());
    } catch (e) {
      setErr(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const shown = useMemo(
    () => (info ? info.images.filter((im) => !onlyUnused || im.usedBy.length === 0) : []),
    [info, onlyUnused]
  );
  const unused = useMemo(() => (info ? info.images.filter((im) => im.usedBy.length === 0) : []), [info]);
  const unusedBytes = unused.reduce((a, im) => a + im.bytes, 0);
  const pickedBytes = info ? info.images.filter((im) => picked.has(im.id)).reduce((a, im) => a + im.bytes, 0) : 0;
  const pickedUsed = info ? info.images.filter((im) => picked.has(im.id) && im.usedBy.length).length : 0;

  async function remove(body, confirmText) {
    if (dirty) return setMsg('❌ Pehle upar "Save Changes" dabao, phir delete karo (nahi to tumhare unsaved changes ud sakte hain).');
    if (!confirm(confirmText)) return;
    setBusy(true);
    setMsg('');
    try {
      const res = await fetch('/api/admin/storage', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'Delete failed');
      setMsg(`✔ ${j.deleted} image delete hui, ${fmt(j.freed)} khali hua.`);
      if (j.contentChanged) await onContentChanged();
      await load();
    } catch (e) {
      setMsg('❌ ' + e.message);
    } finally {
      setBusy(false);
    }
  }

  const toggle = (id) =>
    setPicked((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  if (err) {
    return (
      <div className="a-card">
        <p className="err">{err}</p>
        <button className="ab" onClick={load}>Retry</button>
      </div>
    );
  }
  if (!info) return <div className="a-card"><p className="muted-a">Storage check ho raha hai…</p></div>;

  const { bytes, limit } = info;
  const pct = Math.min(100, (bytes.total / limit) * 100);
  const level = pct >= 90 ? 'bad' : pct >= 70 ? 'mid' : 'good';
  const parts = [
    ['Images', bytes.images, 'c1'],
    ['Website content', bytes.content, 'c2'],
    ['Leads', bytes.leads, 'c3'],
    ['Stats', bytes.stats, 'c4'],
  ];

  return (
    <div>
      {info.storage === 'file' && (
        <div className="alert info">
          {info.onVercel
            ? 'Database (Redis) connect nahi hai, isliye asli storage nahi dikh sakta.'
            : 'Local mode: ye data .data/store.json file me hai.'}
        </div>
      )}

      <div className="a-card">
        <h3>💽 Storage Usage</h3>
        <div className="st-top">
          <div>
            <b className="st-big">{fmt(bytes.total)}</b>
            <span className="muted-a"> used of {fmt(limit)}</span>
          </div>
          <div className={`st-pct ${level}`}>{pct.toFixed(pct < 10 ? 2 : 1)}%</div>
        </div>
        <div className={`st-bar ${level}`}><i style={{ width: `${Math.max(pct, bytes.total ? 0.6 : 0)}%` }} /></div>
        <p className="muted-a" style={{ marginTop: 8 }}>
          <b>{fmt(Math.max(0, limit - bytes.total))}</b> bacha hai.
          {pct >= 70 && ' ⚠ Storage bharne wala hai — neeche se bade/unused images delete karo.'}
        </p>

        <div className="st-split">
          {parts.map(([label, val, cls]) => (
            <div key={label} className="st-part">
              <span className={`dot ${cls}`} />
              <div>
                <small>{label}</small>
                <b>{fmt(val)}</b>
              </div>
            </div>
          ))}
        </div>
        <p className="muted-a" style={{ marginTop: 12, fontSize: 12.5 }}>
          Note: ye sirf is website ka data hai (hamare hisaab se count). Limit {fmt(limit)} maani gayi hai (Upstash free plan). Asli limit Upstash dashboard me dekh lo; alag ho to Vercel env me <code>STORAGE_LIMIT_MB</code> set karo.
        </p>
      </div>

      <div className="a-card">
        <h3>🖼 Images ({info.images.length})</h3>

        {unused.length > 0 && (
          <div className="alert info st-unused">
            <span>
              <b>{unused.length}</b> image kisi website me use nahi ho rahi — <b>{fmt(unusedBytes)}</b> bach sakta hai.
            </span>
            <button
              className="ab sm danger"
              disabled={busy}
              onClick={() => remove({ unused: true }, `${unused.length} unused images delete karni hain (${fmt(unusedBytes)})?`)}
            >
              🧹 Unused sab delete karo
            </button>
          </div>
        )}

        {info.images.length === 0 ? (
          <p className="muted-a">Abhi koi uploaded image nahi hai. (Link se lagayi gayi images yahan nahi aati.)</p>
        ) : (
          <>
            <div className="toolbar">
              <label className="st-check">
                <input type="checkbox" checked={onlyUnused} onChange={(e) => setOnlyUnused(e.target.checked)} /> Sirf unused dikhao
              </label>
              <button
                className="ab sm"
                onClick={() => setPicked(picked.size === shown.length ? new Set() : new Set(shown.map((i) => i.id)))}
              >
                {picked.size === shown.length && shown.length ? 'Sab unselect' : 'Sab select'}
              </button>
              <button
                className="ab sm danger"
                disabled={!picked.size || busy}
                onClick={() =>
                  remove(
                    { ids: [...picked] },
                    `${picked.size} image delete karni hain (${fmt(pickedBytes)})?` +
                      (pickedUsed ? `\n\n⚠ Inme se ${pickedUsed} image websites me lagi hain — un websites se image hat jayegi.` : '')
                  )
                }
              >
                🗑 Selected delete ({picked.size}{picked.size ? ` • ${fmt(pickedBytes)}` : ''})
              </button>
            </div>
            {msg && <div className={`alert ${msg.startsWith('✔') ? 'info' : 'warn'}`}>{msg}</div>}

            <div className="img-rows">
              {shown.map((im) => {
                const share = bytes.images ? (im.bytes / bytes.images) * 100 : 0;
                return (
                  <div key={im.id} className={`img-row ${picked.has(im.id) ? 'sel' : ''}`}>
                    <input type="checkbox" checked={picked.has(im.id)} onChange={() => toggle(im.id)} aria-label="select" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/api/img/${im.id}`} alt="" loading="lazy" />
                    <div className="ir-main">
                      <b>{fmt(im.bytes)}</b>
                      <div className="bar"><i style={{ width: `${Math.max(share, 1.5)}%` }} /></div>
                      <small className="muted-a">
                        {im.id}
                        {im.createdAt ? ` • ${new Date(im.createdAt).toLocaleDateString('en-IN')}` : ''}
                      </small>
                      <div className="ir-use">
                        {im.usedBy.length ? (
                          im.usedBy.map((u, i) => <span key={i} className="tag rent">{u.title}</span>)
                        ) : (
                          <span className="tag sold">Unused</span>
                        )}
                      </div>
                    </div>
                    <div className="ir-act">
                      <a className="ab sm" href={`/api/img/${im.id}`} target="_blank" rel="noopener noreferrer">↗</a>
                      <button
                        className="ab sm danger"
                        disabled={busy}
                        onClick={() =>
                          remove(
                            { ids: [im.id] },
                            im.usedBy.length
                              ? `Ye image "${im.usedBy.map((u) => u.title).join(', ')}" me lagi hai. Delete karne par wahan se hat jayegi. Delete karein?`
                              : `Ye image (${fmt(im.bytes)}) delete karni hai?`
                          )
                        }
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                );
              })}
              {shown.length === 0 && <p className="muted-a">Koi unused image nahi hai. 🎉</p>}
            </div>
          </>
        )}
        {!info.images.length && msg && <div className="alert info" style={{ marginTop: 12 }}>{msg}</div>}
        <button className="ab sm" style={{ marginTop: 14 }} onClick={load} disabled={busy}>🔄 Refresh</button>
      </div>
    </div>
  );
}
