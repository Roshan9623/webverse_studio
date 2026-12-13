import './globals.css';
import { getContent } from '@/lib/db';

// Fonts browser me <link> se load hote hain (next/font/google build me fail ho raha tha).
const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Poppins:wght@400;500;600;700&display=swap';

export async function generateMetadata() {
  const { settings } = await getContent();
  return {
    title: { default: settings.seoTitle || settings.brandName, template: `%s | ${settings.brandName}` },
    description: settings.seoDescription,
    openGraph: { title: settings.seoTitle, description: settings.seoDescription, type: 'website' },
  };
}

export const viewport = { themeColor: '#0b0720', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children }) {
  const { settings } = await getContent();
  const theme = {
    '--accent': settings.accent,
    '--accent2': settings.accent2,
    '--accent3': settings.accent3,
  };
  return (
    <html lang="hi" style={theme}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body>{children}</body>
    </html>
  );
}







// import './globals.css';
// import { Poppins, Orbitron } from 'next/font/google';
// import { getContent } from '@/lib/db';

// const body = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap' });
// const head = Orbitron({ subsets: ['latin'], weight: ['500', '700', '900'], variable: '--font-head', display: 'swap' });

// export async function generateMetadata() {
//   const { settings } = await getContent();
//   return {
//     title: { default: settings.seoTitle || settings.brandName, template: `%s | ${settings.brandName}` },
//     description: settings.seoDescription,
//     openGraph: { title: settings.seoTitle, description: settings.seoDescription, type: 'website' },
//   };
// }

// export const viewport = { themeColor: '#0b0720', width: 'device-width', initialScale: 1 };

// export default async function RootLayout({ children }) {
//   const { settings } = await getContent();
//   const theme = {
//     '--accent': settings.accent,
//     '--accent2': settings.accent2,
//     '--accent3': settings.accent3,
//   };
//   return (
//     <html lang="hi" className={`${body.variable} ${head.variable}`} style={theme}>
//       <body>{children}</body>
//     </html>
//   );
// }
