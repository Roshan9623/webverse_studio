'use client';
import { useState } from 'react';
import { waLink } from '@/lib/util';

export default function LeadForm({ whatsapp, type = 'general', websiteId = '', websiteTitle = '', title, subtitle, placeholder }) {
  const [form, setForm] = useState({ name: '', phone: '', message: '', hp: '' });
  const [state, setState] = useState('idle'); // idle | sending | done | error
  const [err, setErr] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setState('sending');
    setErr('');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type, websiteId, websiteTitle }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'Kuch galat ho gaya');
      try {
        window.fbq?.('track', 'Lead'); // Meta Pixel (agar lagi ho)
      } catch {}
      setState('done');
    } catch (ex) {
      setErr(ex.message);
      setState('error');
    }
  }

  if (state === 'done') {
    const text = `Hi! Maine website pe enquiry bheji hai${websiteTitle ? ` (${websiteTitle})` : ''}. Mera naam ${form.name} hai.`;
    return (
      <div className="lead-form glass done">
        <div className="empty-emoji">✅</div>
        <h3>Enquiry mil gayi!</h3>
        <p>Hum jaldi hi aapko contact karenge. Jaldi baat karni ho to seedha WhatsApp karo 👇</p>
        <a className="btn btn-wa" href={waLink(whatsapp, text)} target="_blank" rel="noopener noreferrer">
          WhatsApp pe Message Karo
        </a>
      </div>
    );
  }

  return (
    <form className="lead-form glass" onSubmit={submit}>
      {title && <h3>{title}</h3>}
      {subtitle && <p className="muted">{subtitle}</p>}
      <label className="hp" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" value={form.hp} onChange={set('hp')} />
      </label>
      <input className="input" placeholder="Aapka naam *" value={form.name} onChange={set('name')} required maxLength={80} />
      <input
        className="input"
        placeholder="WhatsApp / Phone number *"
        inputMode="tel"
        value={form.phone}
        onChange={set('phone')}
        required
        maxLength={25}
      />
      <textarea
        className="input"
        rows={3}
        placeholder={placeholder || 'Aapki requirement / sawal (optional)'}
        value={form.message}
        onChange={set('message')}
        maxLength={1000}
      />
      {state === 'error' && <p className="form-err">⚠ {err}</p>}
      <button className="btn btn-primary" disabled={state === 'sending'}>
        {state === 'sending' ? 'Bhej raha hu…' : 'Enquiry Bhejo'}
      </button>
    </form>
  );
}













// 'use client';
// import { useState } from 'react';
// import { waLink } from '@/lib/util';

// export default function LeadForm({ whatsapp, type = 'general', websiteId = '', websiteTitle = '', title, subtitle, placeholder }) {
//   const [form, setForm] = useState({ name: '', phone: '', message: '', hp: '' });
//   const [state, setState] = useState('idle'); // idle | sending | done | error
//   const [err, setErr] = useState('');

//   const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

//   async function submit(e) {
//     e.preventDefault();
//     setState('sending');
//     setErr('');
//     try {
//       const res = await fetch('/api/lead', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ ...form, type, websiteId, websiteTitle }),
//       });
//       const j = await res.json().catch(() => ({}));
//       if (!res.ok) throw new Error(j.error || 'Kuch galat ho gaya');
//       setState('done');
//     } catch (ex) {
//       setErr(ex.message);
//       setState('error');
//     }
//   }

//   if (state === 'done') {
//     const text = `Hi! Maine website pe enquiry bheji hai${websiteTitle ? ` (${websiteTitle})` : ''}. Mera naam ${form.name} hai.`;
//     return (
//       <div className="lead-form glass done">
//         <div className="empty-emoji">✅</div>
//         <h3>Enquiry mil gayi!</h3>
//         <p>Hum jaldi hi aapko contact karenge. Jaldi baat karni ho to seedha WhatsApp karo 👇</p>
//         <a className="btn btn-wa" href={waLink(whatsapp, text)} target="_blank" rel="noopener noreferrer">
//           WhatsApp pe Message Karo
//         </a>
//       </div>
//     );
//   }

//   return (
//     <form className="lead-form glass" onSubmit={submit}>
//       {title && <h3>{title}</h3>}
//       {subtitle && <p className="muted">{subtitle}</p>}
//       <label className="hp" aria-hidden="true">
//         Website
//         <input tabIndex={-1} autoComplete="off" value={form.hp} onChange={set('hp')} />
//       </label>
//       <input className="input" placeholder="Aapka naam *" value={form.name} onChange={set('name')} required maxLength={80} />
//       <input
//         className="input"
//         placeholder="WhatsApp / Phone number *"
//         inputMode="tel"
//         value={form.phone}
//         onChange={set('phone')}
//         required
//         maxLength={25}
//       />
//       <textarea
//         className="input"
//         rows={3}
//         placeholder={placeholder || 'Aapki requirement / sawal (optional)'}
//         value={form.message}
//         onChange={set('message')}
//         maxLength={1000}
//       />
//       {state === 'error' && <p className="form-err">⚠ {err}</p>}
//       <button className="btn btn-primary" disabled={state === 'sending'}>
//         {state === 'sending' ? 'Bhej raha hu…' : 'Enquiry Bhejo'}
//       </button>
//     </form>
//   );
// }
