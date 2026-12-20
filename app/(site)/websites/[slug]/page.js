import Link from 'next/link';
import { notFound } from 'next/navigation';
import RichText from '@/components/RichText';
import WaButton from '@/components/WaButton';
import TrackView from '@/components/TrackView';
import LeadForm from '@/components/LeadForm';
import SiteCard from '@/components/SiteCard';
import Gallery from '@/components/Gallery';
import { getContent } from '@/lib/db';
import { getBaseUrl } from '@/lib/site';
import { buildMessages, csv, discountPercent, gradientFor, lines, money, waLink } from '@/lib/util';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { websites } = await getContent();
  const s = websites.find((w) => w.slug === params.slug && w.visible);
  if (!s) return { title: 'Not found' };
  return { title: s.title, description: s.shortDesc };
}

export default async function SiteDetail({ params }) {
  const { settings, websites, categories } = await getContent();
  const site = websites.find((w) => w.slug === params.slug && w.visible);
  if (!site) notFound();

  const base = getBaseUrl();
  const msgs = buildMessages(settings, site, base);
  const cat = categories.find((c) => c.id === site.category);
  const sold = site.status === 'sold';
  const canBuy = site.buyEnabled && site.buyPrice !== '';
  const canRent = site.rentEnabled && site.rentPrice !== '';
  const off = discountPercent(site.oldPrice, site.buyPrice);
  const features = lines(site.features);
  // main image + gallery images ek hi viewer me (duplicate hata ke)
  const images = [...new Set([site.image, ...lines(site.gallery)].filter(Boolean))];
  const related = websites
    .filter((w) => w.visible && w.id !== site.id && w.category === site.category)
    .slice(0, 3);

  return (
    <>
      <TrackView id={site.id} />
      <div className="wrap page-top">
        <div className="crumbs">
          <Link href="/">Home</Link> / <Link href="/websites">Websites</Link> / {site.title}
        </div>
      </div>

      <div className="wrap detail">
        <div>
          <Gallery
            images={images}
            title={site.title}
            fallback={
              <div className="site-ph" style={{ background: gradientFor(site.title) }}>
                <span>{site.title.slice(0, 1)}</span>
                <i>{cat?.emoji || '🌐'}</i>
              </div>
            }
          />

          {site.description && (
            <div className="panel glass">
              <h2>📖 Website ke baare me</h2>
              <RichText text={site.description} settings={settings} />
            </div>
          )}

          {features.length > 0 && (
            <div className="panel glass">
              <h2>✨ Features</h2>
              <ul className="features">
                {features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="buy-box glass">
          <div className="thumb-badges" style={{ position: 'static', marginBottom: 12 }}>
            {cat && <span className="chip">{cat.emoji} {cat.name}</span>}
            {site.badge && <span className="chip chip-hot">{site.badge}</span>}
            {sold && <span className="chip" style={{ color: 'var(--danger)' }}>SOLD OUT</span>}
          </div>
          <h1>{site.title}</h1>
          <p className="muted" style={{ fontSize: 14 }}>{site.shortDesc}</p>

          {canBuy && (
            <div className="opt">
              <small>BUY — ek baar payment</small>
              <div className="big">
                {money(settings, site.buyPrice)}
                {site.oldPrice !== '' && Number(site.oldPrice) > Number(site.buyPrice) && <s>{money(settings, site.oldPrice)}</s>}
                {off > 0 && <span style={{ color: 'var(--ok)' }}>{off}% OFF</span>}
              </div>
              <WaButton href={waLink(settings.whatsapp, msgs.buy)} siteId={site.id} className="btn btn-wa" disabled={sold}>
                {sold ? 'Sold Out' : '💬 Buy on WhatsApp'}
              </WaButton>
            </div>
          )}

          {canRent && (
            <div className="opt">
              <small>RENT — monthly plan</small>
              <div className="big">
                {money(settings, site.rentPrice)}
                <span>{site.rentPeriod}</span>
              </div>
              <WaButton href={waLink(settings.whatsapp, msgs.rent)} siteId={site.id} className="btn btn-primary">
                🔑 Rent on WhatsApp
              </WaButton>
            </div>
          )}

          {!canBuy && !canRent && (
            <div className="opt">
              <small>PRICE</small>
              <div className="big">Contact karo</div>
              <WaButton href={waLink(settings.whatsapp, msgs.buy || settings.generalMessage)} siteId={site.id} className="btn btn-wa">
                💬 WhatsApp pe Pucho
              </WaButton>
            </div>
          )}

          {site.demoUrl && (
            <a href={site.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ width: '100%' }}>
              🌐 Live Demo Dekho
            </a>
          )}

          <div className="meta">
            {site.deliveryTime && <div><span>Delivery</span><b>{site.deliveryTime}</b></div>}
            {site.techStack && <div><span>Tech</span><b>{site.techStack}</b></div>}
            <div><span>Status</span><b style={{ color: sold ? 'var(--danger)' : 'var(--ok)' }}>{sold ? 'Sold' : 'Available'}</b></div>
          </div>
          {csv(site.tags).length > 0 && (
            <div className="trust">
              {csv(site.tags).map((t) => <span key={t}>#{t}</span>)}
            </div>
          )}
          <div className="trust">
            <span>🔒 Secure deal</span>
            <span>🛠 Free setup help</span>
            <span><Link href="/policies/refund-policy">Refund policy</Link></span>
          </div>
        </aside>
      </div>

      <section>
        <div className="wrap contact-grid">
          <div className="cta-band">
            <h2>Is website me changes chahiye?</h2>
            <p>Logo, colors, content — sab aapke hisaab se customize hoga. WhatsApp pe batao.</p>
            <div className="hero-cta">
              <WaButton href={waLink(settings.whatsapp, msgs.buy || settings.generalMessage)} siteId={site.id} className="btn btn-wa">
                WhatsApp pe Baat Karo
              </WaButton>
            </div>
          </div>
          <LeadForm
            whatsapp={settings.whatsapp}
            type={canBuy ? 'buy' : 'rent'}
            websiteId={site.id}
            websiteTitle={site.title}
            title="Ya number chhodo"
            subtitle={`"${site.title}" ke liye hum aapko contact karenge.`}
          />
        </div>
      </section>

      {related.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head">
              <h2>Aur <span className="grad">Pasand Aa Sakti Hain</span></h2>
            </div>
            <div className="grid">
              {related.map((s) => (
                <SiteCard key={s.id} site={s} settings={settings} categories={categories} base={base} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
