// Página /links (la de la bio de Instagram). Para cambiar un botón se edita solo esta lista:
// el orden de la lista es el orden en pantalla.
// principal: true = botón grande; false = enlace chico de abajo. destacado: el botón de color.
// evento: el nombre que llega al píxel de Meta / Analytics como links_click.
import { WHATSAPP_URL } from '@/lib/data';

const BRIEF = 'Hola, tengo un brief: qué necesito, para cuándo y presupuesto aproximado.';

// los enlaces internos llevan el origen, para saber qué tráfico vino de la bio
const desdeBio = (ruta) => `${ruta}?from=ig-links`;

export const LINKS = [
    { texto: 'Mandanos tu brief', url: `${WHATSAPP_URL}?text=${encodeURIComponent(BRIEF)}`, principal: true, destacado: true, evento: 'brief_whatsapp' },
    { texto: 'Lo nuevo: WOU Radio', url: desdeBio('/proyectos/radio-wou'), principal: true, evento: 'lo_nuevo' },
    { texto: 'Ver proyectos', url: desdeBio('/proyectos'), principal: true, evento: 'proyectos' },
    { texto: 'Qué hacemos', url: desdeBio('/servicios'), principal: true, evento: 'servicios' },
    { texto: 'Agendá una llamada', url: desdeBio('/contacto'), principal: true, evento: 'agenda' },

    { texto: 'Email', url: 'mailto:estudiojogging@gmail.com', principal: false, evento: 'email' },
    { texto: 'TikTok', url: 'https://www.tiktok.com/@estudiojogging', principal: false, evento: 'tiktok' },
    { texto: 'LinkedIn', url: 'https://www.linkedin.com/company/105711671/', principal: false, evento: 'linkedin' },
    { texto: 'Playlist', url: 'https://open.spotify.com/playlist/3qr0AtG9AqBKfyWZw44nxU', principal: false, evento: 'playlist' },
];

// ID del píxel de Meta. TODO: pedirlo al estudio. Vacío = el píxel no se carga.
export const META_PIXEL_ID = '';