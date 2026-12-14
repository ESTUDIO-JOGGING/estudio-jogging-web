// Diseño y desarrollo: florentin.studio
import './globals.css';
import { preload } from 'react-dom';

import { SITE_URL, OPEN_GRAPH } from '@/lib/seo';
import { SOCIAL_ICONS } from '@/lib/data';

const description = 'Estudio creativo argentino: diseño, comunicación y tecnología 3D para marcas que buscan coherencia, estética y ese "no sé qué" editorial.';

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: 'Estudio Jogging — Diseño, comunicación y 3D',
    description,
    applicationName: 'Estudio Jogging',
    // './' = la dirección de cada página: evita que netlify.app o .html cuenten como copias
    alternates: { canonical: './' },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    icons: {
        // cuadrados y con fondo: Google no muestra el isologo blanco solo
        icon: [
            { url: '/favicon.ico', sizes: '48x48' },
            { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        ],
        apple: '/apple-touch-icon.png',
    },
    openGraph: OPEN_GRAPH,
    twitter: { card: 'summary_large_image' },
};

// ficha del estudio para buscadores (schema.org)
const ESTUDIO = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#estudio`,
            name: 'Estudio Jogging',
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/icon-512.png`,
            image: `${SITE_URL}/assets/og-home.jpg`,
            description,
            email: 'estudiojogging@gmail.com',
            telephone: '+5493513091111',
            areaServed: [
                { '@type': 'City', name: 'Buenos Aires' },
                { '@type': 'City', name: 'Córdoba' },
                { '@type': 'City', name: 'Posadas' },
                { '@type': 'AdministrativeArea', name: 'Santa Cruz, Argentina' },
                { '@type': 'Country', name: 'Argentina' },
                { '@type': 'Place', name: 'Internacional' },
            ],
            knowsAbout: ['Social media', '3D', 'CGI', 'FOOH', 'Branding', 'Diseño web', 'Departamento creativo on demand'],
            sameAs: SOCIAL_ICONS.filter((s) => s.label !== 'Spotify').map((s) => s.href),
        },
        {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#sitio`,
            name: 'Estudio Jogging',
            url: `${SITE_URL}/`,
            inLanguage: 'es-AR',
            publisher: { '@id': `${SITE_URL}/#estudio` },
        },
    ],
};

// Si un archivo de código no se descarga (conexión cortada, o el sitio se actualizó con la página abierta),
// la página se recarga sola; como mucho una vez cada 30 s, para no quedar en un loop.
const RECARGA = "window.__recargar=function(){try{var k='jogging-recarga',t=+sessionStorage.getItem(k)||0;if(Date.now()-t<30000)return;sessionStorage.setItem(k,Date.now());location.reload()}catch(e){}};addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='SCRIPT'&&t.src.indexOf('/_next/static/')>-1)window.__recargar()},true);";

export default function RootLayout({ children }) {
    // las tipografías se piden de entrada, sin esperar al CSS
    for (const peso of ['Ultrabold', 'Regular']) preload(`/fonts/Nikkei/PPNikkeiJournal-${peso}.otf`, { as: 'font', type: 'font/otf', crossOrigin: 'anonymous' });
    return (
        <html lang="es">
            <head>
                <script dangerouslySetInnerHTML={{ __html: RECARGA }} />
            </head>
            <body>
                {children}
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ESTUDIO) }} />
            </body>
        </html>
    );
}
