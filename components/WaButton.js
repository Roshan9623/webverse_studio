'use client';

// WhatsApp link that also counts the click (best-effort) before opening.
export default function WaButton({ href, siteId, className = 'btn', children, disabled }) {
  if (disabled) {
    return (
      <span className={`${className} is-disabled`} aria-disabled="true">
        {children}
      </span>
    );
  }
  const track = () => {
    try {
      window.fbq?.('track', 'Contact'); // Meta Pixel (agar lagi ho)
    } catch {}
    try {
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'wa', id: siteId || '_general' }),
        keepalive: true,
      });
    } catch {}
  };
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={track}>
      {children}
    </a>
  );
}










// 'use client';

// // WhatsApp link that also counts the click (best-effort) before opening.
// export default function WaButton({ href, siteId, className = 'btn', children, disabled }) {
//   if (disabled) {
//     return (
//       <span className={`${className} is-disabled`} aria-disabled="true">
//         {children}
//       </span>
//     );
//   }
//   const track = () => {
//     try {
//       fetch('/api/track', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ type: 'wa', id: siteId || '_general' }),
//         keepalive: true,
//       });
//     } catch {}
//   };
//   return (
//     <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={track}>
//       {children}
//     </a>
//   );
// }
