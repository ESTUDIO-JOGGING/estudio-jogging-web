// Diseño y desarrollo: florentin.studio
import './globals.css';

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
        icon: '/logo/Isologo.svg',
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
            logo: `${SITE_URL}/logo/Isologo.svg`,
            image: `${SITE_URL}/assets/og-hero.jpg`,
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
            knowsAbout: ['Social media', '3D', 'CGI', 'FOOH', 'Branding', 'Diseño web', 'Comunicación empresarial'],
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

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body>
                {children}
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ESTUDIO) }} />
            </body>
        </html>
    );
}
