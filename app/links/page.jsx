import './links.css';
import { LINKS, META_PIXEL_ID } from '@/lib/links';
import { OPEN_GRAPH } from '@/lib/seo';

const description = 'Tu departamento creativo on demand. Branding, 3D, contenido y web.';

export const metadata = {
    title: 'Estudio Jogging: links',
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: null },
    openGraph: { ...OPEN_GRAPH, title: 'Estudio Jogging', description, url: '/links' },
};

// Cada clic manda links_click con el nombre del botón al píxel de Meta y a Google Analytics, si están cargados.
// Sin componentes de React del lado del cliente: un solo listener.
const MEDICION = "document.addEventListener('click',function(e){var a=e.target.closest('[data-evento]');if(!a)return;var b=a.dataset.evento;window.fbq&&fbq('trackCustom','links_click',{boton:b});window.gtag&&gtag('event','links_click',{boton:b})});";

// snippet oficial del píxel de Meta; solo se carga si hay ID en lib/links.js
const PIXEL = (id) => `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');fbq('track','PageView');`;

// nubes del fondo: [altura en %, ancho en px, segundos que tarda en cruzar, cuánto arranca adelantada]
const NUBES = [[4, 96, 26, 5], [14, 34, 18, 12], [24, 60, 22, 3], [38, 28, 15, 9], [50, 80, 30, 20], [63, 40, 19, 2], [74, 110, 34, 14], [86, 30, 16, 7]];

export default function Links() {
    const principales = LINKS.filter((l) => l.principal);
    const secundarios = LINKS.filter((l) => !l.principal);
    const externo = (url) => /^https?:/.test(url) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

    return (
        <main className="links">
            {/* fondo como las pantallas del hero: cielo en degradé, lomas rosadas, nubes que pasan y destellos */}
            <div className="links__fondo" aria-hidden="true">
                {NUBES.map(([top, ancho, dur, delay], n) => (
                    <svg key={n} className="links__nube" style={{ top: `${top}%`, width: ancho, animationDuration: `${dur}s`, animationDelay: `-${delay}s` }} viewBox="0 0 64 36"><path d="M14 32a10 10 0 0 1-1-20 12 12 0 0 1 22-5 9 9 0 0 1 14 6 9.5 9.5 0 0 1 1 19Z" /></svg>
                ))}
                {[1, 2, 3, 4].map((n) => (
                    <svg key={n} className={`links__destello links__destello--${n}`} viewBox="0 0 10 10"><path d="M5 0q.6 4.4 5 5-4.4.6-5 5-.6-4.4-5-5 4.4-.6 5-5Z" /></svg>
                ))}
                <svg className="links__lomas" viewBox="0 0 400 120" preserveAspectRatio="none">
                    <path d="M0 60C80 20 150 30 220 55s120 20 180-10V120H0Z" fill="#fbd6dd" />
                    <path d="M0 85c70-25 140-20 210 0s130 15 190-5V120H0Z" fill="#fce3d4" />
                </svg>
            </div>

            <a href="/?from=ig-links" className="links__logo" data-evento="logo">
                <img src="/logo/Logo%20Estudio%20Jogging%20azul.svg" alt="Estudio Jogging" width="794" height="337" />
            </a>
            <p className="links__lema">Tu departamento creativo on demand.<br />Branding / 3D / Contenido / Web.</p>

            <nav className="links__principales" aria-label="Enlaces principales">
                {principales.map((l) => (
                    <a key={l.evento} href={l.url} data-evento={l.evento} {...externo(l.url)}
                        className={`links__btn${l.destacado ? ' links__btn--destacado' : ''}`}>
                        {l.texto}
                    </a>
                ))}
            </nav>

            <nav className="links__secundarios" aria-label="Otros enlaces">
                {secundarios.map((l) => (
                    <a key={l.evento} href={l.url} data-evento={l.evento} {...externo(l.url)}>{l.texto}</a>
                ))}
            </nav>

            <script dangerouslySetInnerHTML={{ __html: MEDICION }} />
            {META_PIXEL_ID && <script dangerouslySetInnerHTML={{ __html: PIXEL(META_PIXEL_ID) }} />}
        </main>
    );
}
