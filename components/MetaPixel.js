'use client';
import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

// Meta (Facebook) Pixel. ID admin panel > Settings > "Meta Pixel" se aati hai.
// Sirf public website pe chalta hai (admin panel me nahi), isliye tumhari apni admin visits count nahi hongi.
export default function MetaPixel({ id }) {
  const pixelId = String(id || '').replace(/\D/g, '').slice(0, 20); // sirf digits => script me kuch galat nahi ja sakta
  const pathname = usePathname();
  const first = useRef(true);

  // Website ke andar page badalne par (jaise Home -> Websites) naya PageView bhejo.
  // Pehla PageView neeche ke snippet se jata hai.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (pixelId && typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [pathname, pixelId]);

  if (!pixelId) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  );
}
