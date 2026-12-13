'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Dashboard from './Dashboard';
import WebsitesAdmin from './WebsitesAdmin';
import SettingsAdmin from './SettingsAdmin';
import { CategoriesAdmin, ContentAdmin, PoliciesAdmin } from './ContentAdmin';
import LeadsAdmin from './LeadsAdmin';
import BackupAdmin from './BackupAdmin';
import StorageAdmin from './StorageAdmin';

const TABS = [
  ['dashboard', '📊', 'Dashboard'],
  ['websites', '🌐', 'Websites'],
  ['categories', '🗂', 'Categories'],
  ['leads', '📥', 'Leads'],
  ['content', '🛠', 'Services & FAQ'],
  ['policies', '📄', 'Policies'],
  ['settings', '⚙', 'Settings'],
  ['storage', '💽', 'Storage'],
  ['backup', '💾', 'Backup'],
];

export default function AdminApp() {
  const [loaded, setLoaded] = useState(false);
  const [loadErr, setLoadErr] = useState('');
  const [data, setData] = useState(null);
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({});
  const [meta, setMeta] = useState({ storage: 'file', onVercel: false });
  const [tab, setTab] = useState('dashboard');
  const [intent, setIntent] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [menu, setMenu] = useState(false);
  const toastTimer = useRef(null);

  const flash = useCallback((text, kind = 'ok') => {
    setToast({ text, kind });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4200);
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/data', { cache: 'no-store' });
      if (res.status === 401) return window.location.reload();
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || 'Load failed');
      setData(j.content);
      setLeads(j.leads || []);
      setStats(j.stats || {});
      setMeta({ storage: j.storage, onVercel: j.onVercel });
      setLoaded(true);
    } catch (e) {
      setLoadErr(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // warn before closing with unsaved changes
  useEffect(() => {
    const h = (e) => {
      if (dirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  const update = useCallback((fn) => {
    setData((d) => fn(d));
    setDirty(true);
  }, []);

  async function save() {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/data', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: data }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'Save failed');
      setData(j.content);
      setDirty(false);
      flash('✔ Save ho gaya — website live update ho gayi!');
    } catch (e) {
      flash(e.message, 'err');
    } finally {
      setSaving(false);
    }
  }

  async function reset() {
    const res = await fetch('/api/admin/data', { method: 'DELETE' });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) return flash(j.error || 'Reset failed', 'err');
    setData(j.content);
    setDirty(false);
    flash('Reset ho gaya (default content).');
  }

  async function logout() {
    if (dirty && !confirm('Unsaved changes hain. Phir bhi logout karein?')) return;
    await fetch('/api/admin/logout', { method: 'POST' });
    window.location.reload();
  }

  function go(t, i = null) {
    setTab(t);
    setIntent(i);
    setMenu(false);
    window.scrollTo({ top: 0 });
  }

  if (loadErr) {
    return (
      <div className="login-wrap">
        <div className="login-card">
          <h1>❌ Load nahi hua</h1>
          <p className="muted-a">{loadErr}</p>
          <button className="ab primary" onClick={() => location.reload()}>Retry</button>
        </div>
      </div>
    );
  }
  if (!loaded) {
    return (
      <div className="login-wrap">
        <div className="login-card"><p className="muted-a">Loading admin panel…</p></div>
      </div>
    );
  }

  const newLeads = leads.filter((l) => l.status === 'new').length;
  const current = TABS.find((t) => t[0] === tab);

  return (
    <div className="admin-shell">
      <aside className={`a-side ${menu ? 'open' : ''}`}>
        <div className="a-brand">
          <b>{data.settings.brandName}</b>
          <small>Admin Panel</small>
        </div>
        <nav>
          {TABS.map(([k, ic, label]) => (
            <button key={k} className={tab === k ? 'on' : ''} onClick={() => go(k)}>
              <span>{ic}</span> {label}
              {k === 'leads' && newLeads > 0 && <em>{newLeads}</em>}
            </button>
          ))}
        </nav>
        <div className="a-side-foot">
          <a href="/" target="_blank" rel="noopener noreferrer">🌐 Website dekho ↗</a>
          <button onClick={logout}>🚪 Logout</button>
        </div>
      </aside>

      <div className="a-main">
        <header className="a-top">
          <button className="ab sm menu-btn" onClick={() => setMenu((m) => !m)}>☰</button>
          <h1>{current?.[1]} {current?.[2]}</h1>
          <div className="a-top-r">
            {dirty && <span className="dirty">● Unsaved changes</span>}
            <button className="ab primary" onClick={save} disabled={!dirty || saving}>
              {saving ? 'Saving…' : '💾 Save Changes'}
            </button>
          </div>
        </header>

        <div className="a-body">
          {tab === 'dashboard' && <Dashboard data={data} leads={leads} stats={stats} storage={meta.storage} onVercel={meta.onVercel} go={go} />}
          {tab === 'websites' && <WebsitesAdmin data={data} update={update} intent={intent} clearIntent={() => setIntent(null)} />}
          {tab === 'categories' && <CategoriesAdmin data={data} update={update} />}
          {tab === 'leads' && <LeadsAdmin leads={leads} setLeads={setLeads} />}
          {tab === 'content' && <ContentAdmin data={data} update={update} />}
          {tab === 'policies' && <PoliciesAdmin data={data} update={update} />}
          {tab === 'settings' && <SettingsAdmin data={data} update={update} />}
          {tab === 'storage' && <StorageAdmin dirty={dirty} onContentChanged={load} />}
          {tab === 'backup' && (
            <BackupAdmin
              data={data}
              replaceAll={(c) => {
                setData({ ...data, ...c, settings: { ...data.settings, ...c.settings } });
                setDirty(true);
              }}
              onReset={reset}
            />
          )}
        </div>
      </div>

      {toast && <div className={`a-toast ${toast.kind}`}>{toast.text}</div>}
    </div>
  );
}







// 'use client';
// import { useCallback, useEffect, useRef, useState } from 'react';
// import Dashboard from './Dashboard';
// import WebsitesAdmin from './WebsitesAdmin';
// import SettingsAdmin from './SettingsAdmin';
// import { CategoriesAdmin, ContentAdmin, PoliciesAdmin } from './ContentAdmin';
// import LeadsAdmin from './LeadsAdmin';
// import BackupAdmin from './BackupAdmin';

// const TABS = [
//   ['dashboard', '📊', 'Dashboard'],
//   ['websites', '🌐', 'Websites'],
//   ['categories', '🗂', 'Categories'],
//   ['leads', '📥', 'Leads'],
//   ['content', '🛠', 'Services & FAQ'],
//   ['policies', '📄', 'Policies'],
//   ['settings', '⚙', 'Settings'],
//   ['backup', '💾', 'Backup'],
// ];

// export default function AdminApp() {
//   const [loaded, setLoaded] = useState(false);
//   const [loadErr, setLoadErr] = useState('');
//   const [data, setData] = useState(null);
//   const [leads, setLeads] = useState([]);
//   const [stats, setStats] = useState({});
//   const [meta, setMeta] = useState({ storage: 'file', onVercel: false });
//   const [tab, setTab] = useState('dashboard');
//   const [intent, setIntent] = useState(null);
//   const [dirty, setDirty] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [toast, setToast] = useState(null);
//   const [menu, setMenu] = useState(false);
//   const toastTimer = useRef(null);

//   const flash = useCallback((text, kind = 'ok') => {
//     setToast({ text, kind });
//     clearTimeout(toastTimer.current);
//     toastTimer.current = setTimeout(() => setToast(null), 4200);
//   }, []);

//   const load = useCallback(async () => {
//     try {
//       const res = await fetch('/api/admin/data', { cache: 'no-store' });
//       if (res.status === 401) return window.location.reload();
//       const j = await res.json();
//       if (!res.ok) throw new Error(j.error || 'Load failed');
//       setData(j.content);
//       setLeads(j.leads || []);
//       setStats(j.stats || {});
//       setMeta({ storage: j.storage, onVercel: j.onVercel });
//       setLoaded(true);
//     } catch (e) {
//       setLoadErr(e.message);
//     }
//   }, []);

//   useEffect(() => {
//     load();
//   }, [load]);

//   // warn before closing with unsaved changes
//   useEffect(() => {
//     const h = (e) => {
//       if (dirty) {
//         e.preventDefault();
//         e.returnValue = '';
//       }
//     };
//     window.addEventListener('beforeunload', h);
//     return () => window.removeEventListener('beforeunload', h);
//   }, [dirty]);

//   const update = useCallback((fn) => {
//     setData((d) => fn(d));
//     setDirty(true);
//   }, []);

//   async function save() {
//     setSaving(true);
//     try {
//       const res = await fetch('/api/admin/data', {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ content: data }),
//       });
//       const j = await res.json().catch(() => ({}));
//       if (!res.ok) throw new Error(j.error || 'Save failed');
//       setData(j.content);
//       setDirty(false);
//       flash('✔ Save ho gaya — website live update ho gayi!');
//     } catch (e) {
//       flash(e.message, 'err');
//     } finally {
//       setSaving(false);
//     }
//   }

//   async function reset() {
//     const res = await fetch('/api/admin/data', { method: 'DELETE' });
//     const j = await res.json().catch(() => ({}));
//     if (!res.ok) return flash(j.error || 'Reset failed', 'err');
//     setData(j.content);
//     setDirty(false);
//     flash('Reset ho gaya (default content).');
//   }

//   async function logout() {
//     if (dirty && !confirm('Unsaved changes hain. Phir bhi logout karein?')) return;
//     await fetch('/api/admin/logout', { method: 'POST' });
//     window.location.reload();
//   }

//   function go(t, i = null) {
//     setTab(t);
//     setIntent(i);
//     setMenu(false);
//     window.scrollTo({ top: 0 });
//   }

//   if (loadErr) {
//     return (
//       <div className="login-wrap">
//         <div className="login-card">
//           <h1>❌ Load nahi hua</h1>
//           <p className="muted-a">{loadErr}</p>
//           <button className="ab primary" onClick={() => location.reload()}>Retry</button>
//         </div>
//       </div>
//     );
//   }
//   if (!loaded) {
//     return (
//       <div className="login-wrap">
//         <div className="login-card"><p className="muted-a">Loading admin panel…</p></div>
//       </div>
//     );
//   }

//   const newLeads = leads.filter((l) => l.status === 'new').length;
//   const current = TABS.find((t) => t[0] === tab);

//   return (
//     <div className="admin-shell">
//       <aside className={`a-side ${menu ? 'open' : ''}`}>
//         <div className="a-brand">
//           <b>{data.settings.brandName}</b>
//           <small>Admin Panel</small>
//         </div>
//         <nav>
//           {TABS.map(([k, ic, label]) => (
//             <button key={k} className={tab === k ? 'on' : ''} onClick={() => go(k)}>
//               <span>{ic}</span> {label}
//               {k === 'leads' && newLeads > 0 && <em>{newLeads}</em>}
//             </button>
//           ))}
//         </nav>
//         <div className="a-side-foot">
//           <a href="/" target="_blank" rel="noopener noreferrer">🌐 Website dekho ↗</a>
//           <button onClick={logout}>🚪 Logout</button>
//         </div>
//       </aside>

//       <div className="a-main">
//         <header className="a-top">
//           <button className="ab sm menu-btn" onClick={() => setMenu((m) => !m)}>☰</button>
//           <h1>{current?.[1]} {current?.[2]}</h1>
//           <div className="a-top-r">
//             {dirty && <span className="dirty">● Unsaved changes</span>}
//             <button className="ab primary" onClick={save} disabled={!dirty || saving}>
//               {saving ? 'Saving…' : '💾 Save Changes'}
//             </button>
//           </div>
//         </header>

//         <div className="a-body">
//           {tab === 'dashboard' && <Dashboard data={data} leads={leads} stats={stats} storage={meta.storage} onVercel={meta.onVercel} go={go} />}
//           {tab === 'websites' && <WebsitesAdmin data={data} update={update} intent={intent} clearIntent={() => setIntent(null)} />}
//           {tab === 'categories' && <CategoriesAdmin data={data} update={update} />}
//           {tab === 'leads' && <LeadsAdmin leads={leads} setLeads={setLeads} />}
//           {tab === 'content' && <ContentAdmin data={data} update={update} />}
//           {tab === 'policies' && <PoliciesAdmin data={data} update={update} />}
//           {tab === 'settings' && <SettingsAdmin data={data} update={update} />}
//           {tab === 'backup' && (
//             <BackupAdmin
//               data={data}
//               replaceAll={(c) => {
//                 setData({ ...data, ...c, settings: { ...data.settings, ...c.settings } });
//                 setDirty(true);
//               }}
//               onReset={reset}
//             />
//           )}
//         </div>
//       </div>

//       {toast && <div className={`a-toast ${toast.kind}`}>{toast.text}</div>}
//     </div>
//   );
// }
