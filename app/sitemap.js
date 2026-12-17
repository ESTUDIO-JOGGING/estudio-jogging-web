import { PROYECTOS } from '@/lib/proyectos';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

// /sitemap.xml: los proyectos nuevos de lib/proyectos.js entran solos.
// La home sin barra final, igual que su canonical.
export default function sitemap() {
    const rutas = ['', '/servicios', '/proyectos', '/nosotros', '/contacto', ...PROYECTOS.map((p) => `/proyectos/${p.slug}`)];
    return rutas.map((r) => ({ url: SITE_URL + r }));
}
