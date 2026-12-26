'use client';
import { Area, Color, Text, Toggle } from './Fields';
import { ListEditor } from './Fields';

export default function SettingsAdmin({ data, update }) {
  const s = data.settings;
  const set = (k) => (v) => update((d) => ({ ...d, settings: { ...d.settings, [k]: v } }));

  return (
    <div>
      <div className="a-card">
        <h3>🏷 Brand & Contact</h3>
        <div className="af-grid">
          <Text label="Brand / Business name" value={s.brandName} onChange={set('brandName')} />
          <Text label="Tagline" value={s.tagline} onChange={set('tagline')} />
          <Text label="WhatsApp number" value={s.whatsapp} onChange={set('whatsapp')} hint="Country code ke saath: 919315122793" />
          <Text label="Email (optional)" value={s.email} onChange={set('email')} type="email" />
          <Text label="Working hours" value={s.workingHours} onChange={set('workingHours')} />
          <Text label="Currency symbol" value={s.currency} onChange={set('currency')} maxLength={4} />
        </div>
      </div>

      <div className="a-card">
        <h3>🎨 Theme Colors</h3>
        <div className="af-grid">
          <Color label="Accent (pink)" value={s.accent} onChange={set('accent')} />
          <Color label="Accent 2 (purple)" value={s.accent2} onChange={set('accent2')} />
          <Color label="Accent 3 (cyan)" value={s.accent3} onChange={set('accent3')} />
        </div>
        <div className="theme-prev" style={{ background: `linear-gradient(90deg, ${s.accent}, ${s.accent2}, ${s.accent3})` }} />
      </div>

      <div className="a-card">
        <h3>🦸 Home Page Hero</h3>
        <div className="af-grid">
          <Text label="Top badge" value={s.heroBadge} onChange={set('heroBadge')} wide />
          <Text label="Title (line 1)" value={s.heroTitle} onChange={set('heroTitle')} />
          <Text label="Title (colored line 2)" value={s.heroHighlight} onChange={set('heroHighlight')} />
          <Area label="Subtitle" value={s.heroSubtitle} onChange={set('heroSubtitle')} rows={3} />
          <Text label="Primary button text" value={s.heroPrimaryCta} onChange={set('heroPrimaryCta')} />
          <Text label="WhatsApp button text" value={s.heroSecondaryCta} onChange={set('heroSecondaryCta')} />
          <Text label="Background Japanese text" value={s.heroJp} onChange={set('heroJp')} hint="Jaise: ウェブ, 夢, アニメ" maxLength={8} />
        </div>
        <h4 className="sub">Stats (hero ke neeche)</h4>
        <ListEditor
          items={s.stats}
          onChange={set('stats')}
          fields={[{ key: 'value', label: 'Value (50+)' }, { key: 'label', label: 'Label' }]}
          blank={{ value: '', label: '' }}
          addLabel="+ Add stat"
          titleOf={(i) => i.label}
        />
      </div>

      <div className="a-card">
        <h3>📢 Announcement Bar</h3>
        <div className="af-grid">
          <Toggle label="Top bar dikhao" checked={s.announcementEnabled} onChange={set('announcementEnabled')} />
          <div />
          <Text label="Text" value={s.announcementText} onChange={set('announcementText')} wide />
        </div>
      </div>

      <div className="a-card">
        <h3>💬 WhatsApp Messages</h3>
        <p className="muted-a">
          Variables: <code>{'{title}'}</code> website ka naam, <code>{'{price}'}</code> buy price, <code>{'{rent}'}</code> rent price, <code>{'{url}'}</code> website ka link.
        </p>
        <div className="af-grid">
          <Area label="Buy message" value={s.buyMessage} onChange={set('buyMessage')} rows={3} />
          <Area label="Rent message" value={s.rentMessage} onChange={set('rentMessage')} rows={3} />
          <Area label="General chat message" value={s.generalMessage} onChange={set('generalMessage')} rows={2} />
          <Area label="Custom website message" value={s.customMessage} onChange={set('customMessage')} rows={2} />
        </div>
      </div>

      <div className="a-card">
        <h3>🔗 Social Links</h3>
        <div className="af-grid">
          <Text label="Instagram" value={s.instagram} onChange={set('instagram')} placeholder="https://instagram.com/..." />
          <Text label="YouTube" value={s.youtube} onChange={set('youtube')} />
          <Text label="Telegram" value={s.telegram} onChange={set('telegram')} />
          <Text label="Facebook" value={s.facebook} onChange={set('facebook')} />
        </div>
      </div>

      <div className="a-card">
        <h3>📈 Meta Pixel (Facebook / Instagram Ads)</h3>
        <p className="muted-a">
          Yahan apni Pixel ID paste karo, Save Changes dabao — website pe apne aap lag jayega. Khali chhodoge to pixel band rahega.
          Meta ko har page view, WhatsApp button click (<code>Contact</code>) aur enquiry form (<code>Lead</code>) ki jaankari milegi.
        </p>
        <div className="af-grid">
          <Text
            label="Pixel ID"
            value={s.metaPixelId}
            onChange={(v) => set('metaPixelId')(v.replace(/\D/g, '').slice(0, 20))}
            placeholder="jaise: 123456789012345"
            hint="Sirf numbers (15-16 digit). Events Manager > Data Sources me milti hai."
          />
        </div>
      </div>

      <div className="a-card">
        <h3>🔎 Footer & SEO</h3>
        <div className="af-grid">
          <Area label="Footer text" value={s.footerText} onChange={set('footerText')} rows={2} />
          <Text label="SEO title" value={s.seoTitle} onChange={set('seoTitle')} wide />
          <Area label="SEO description" value={s.seoDescription} onChange={set('seoDescription')} rows={2} />
        </div>
      </div>
    </div>
  );
}











// 'use client';
// import { Area, Color, Text, Toggle } from './Fields';
// import { ListEditor } from './Fields';

// export default function SettingsAdmin({ data, update }) {
//   const s = data.settings;
//   const set = (k) => (v) => update((d) => ({ ...d, settings: { ...d.settings, [k]: v } }));

//   return (
//     <div>
//       <div className="a-card">
//         <h3>🏷 Brand & Contact</h3>
//         <div className="af-grid">
//           <Text label="Brand / Business name" value={s.brandName} onChange={set('brandName')} />
//           <Text label="Tagline" value={s.tagline} onChange={set('tagline')} />
//           <Text label="WhatsApp number" value={s.whatsapp} onChange={set('whatsapp')} hint="Country code ke saath: 919315122793" />
//           <Text label="Email (optional)" value={s.email} onChange={set('email')} type="email" />
//           <Text label="Working hours" value={s.workingHours} onChange={set('workingHours')} />
//           <Text label="Currency symbol" value={s.currency} onChange={set('currency')} maxLength={4} />
//         </div>
//       </div>

//       <div className="a-card">
//         <h3>🎨 Theme Colors</h3>
//         <div className="af-grid">
//           <Color label="Accent (pink)" value={s.accent} onChange={set('accent')} />
//           <Color label="Accent 2 (purple)" value={s.accent2} onChange={set('accent2')} />
//           <Color label="Accent 3 (cyan)" value={s.accent3} onChange={set('accent3')} />
//         </div>
//         <div className="theme-prev" style={{ background: `linear-gradient(90deg, ${s.accent}, ${s.accent2}, ${s.accent3})` }} />
//       </div>

//       <div className="a-card">
//         <h3>🦸 Home Page Hero</h3>
//         <div className="af-grid">
//           <Text label="Top badge" value={s.heroBadge} onChange={set('heroBadge')} wide />
//           <Text label="Title (line 1)" value={s.heroTitle} onChange={set('heroTitle')} />
//           <Text label="Title (colored line 2)" value={s.heroHighlight} onChange={set('heroHighlight')} />
//           <Area label="Subtitle" value={s.heroSubtitle} onChange={set('heroSubtitle')} rows={3} />
//           <Text label="Primary button text" value={s.heroPrimaryCta} onChange={set('heroPrimaryCta')} />
//           <Text label="WhatsApp button text" value={s.heroSecondaryCta} onChange={set('heroSecondaryCta')} />
//           <Text label="Background Japanese text" value={s.heroJp} onChange={set('heroJp')} hint="Jaise: ウェブ, 夢, アニメ" maxLength={8} />
//         </div>
//         <h4 className="sub">Stats (hero ke neeche)</h4>
//         <ListEditor
//           items={s.stats}
//           onChange={set('stats')}
//           fields={[{ key: 'value', label: 'Value (50+)' }, { key: 'label', label: 'Label' }]}
//           blank={{ value: '', label: '' }}
//           addLabel="+ Add stat"
//           titleOf={(i) => i.label}
//         />
//       </div>

//       <div className="a-card">
//         <h3>📢 Announcement Bar</h3>
//         <div className="af-grid">
//           <Toggle label="Top bar dikhao" checked={s.announcementEnabled} onChange={set('announcementEnabled')} />
//           <div />
//           <Text label="Text" value={s.announcementText} onChange={set('announcementText')} wide />
//         </div>
//       </div>

//       <div className="a-card">
//         <h3>💬 WhatsApp Messages</h3>
//         <p className="muted-a">
//           Variables: <code>{'{title}'}</code> website ka naam, <code>{'{price}'}</code> buy price, <code>{'{rent}'}</code> rent price, <code>{'{url}'}</code> website ka link.
//         </p>
//         <div className="af-grid">
//           <Area label="Buy message" value={s.buyMessage} onChange={set('buyMessage')} rows={3} />
//           <Area label="Rent message" value={s.rentMessage} onChange={set('rentMessage')} rows={3} />
//           <Area label="General chat message" value={s.generalMessage} onChange={set('generalMessage')} rows={2} />
//           <Area label="Custom website message" value={s.customMessage} onChange={set('customMessage')} rows={2} />
//         </div>
//       </div>

//       <div className="a-card">
//         <h3>🔗 Social Links</h3>
//         <div className="af-grid">
//           <Text label="Instagram" value={s.instagram} onChange={set('instagram')} placeholder="https://instagram.com/..." />
//           <Text label="YouTube" value={s.youtube} onChange={set('youtube')} />
//           <Text label="Telegram" value={s.telegram} onChange={set('telegram')} />
//           <Text label="Facebook" value={s.facebook} onChange={set('facebook')} />
//         </div>
//       </div>

//       <div className="a-card">
//         <h3>🔎 Footer & SEO</h3>
//         <div className="af-grid">
//           <Area label="Footer text" value={s.footerText} onChange={set('footerText')} rows={2} />
//           <Text label="SEO title" value={s.seoTitle} onChange={set('seoTitle')} wide />
//           <Area label="SEO description" value={s.seoDescription} onChange={set('seoDescription')} rows={2} />
//         </div>
//       </div>
//     </div>
//   );
// }
