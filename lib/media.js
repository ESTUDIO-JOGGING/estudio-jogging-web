import fs from 'fs';
import path from 'path';
import { imageSize } from 'next/dist/compiled/image-size'; // ponytail: copia interna de Next (versión fija en package.json); si se actualiza Next y falla, instalar image-size

// { width, height } de una imagen de public/ (en un video, las de su póster .jpg); así el navegador reserva
// el lugar antes de descargarla: nada salta y la carga diferida no pide todo junto.
export function medidas(url) {
    const file = path.join(process.cwd(), 'public', url.replace(/\.mp4$/i, '.jpg'));
    if (!fs.existsSync(file)) return {};
    const { width, height } = imageSize(file);
    return { width, height };
}

// Server-only (build time): lista los archivos de public/media/proyectos/<slug>.
// leer la carpeta evita mantener listas de imágenes a mano; agregar una imagen = soltarla en la carpeta.
export function getMedia(slug) {
    const dir = path.join(process.cwd(), 'public', 'media', 'proyectos', slug);
    if (!fs.existsSync(dir)) return { cover: null, galeria: [] };
    const files = fs.readdirSync(dir).filter((f) => /\.(webp|jpe?g|png|gif|mp4|webm)$/i.test(f)).sort();
    const url = (f) => `/media/proyectos/${slug}/${f}`;
    const coverFile = files.find((f) => f.startsWith('cover-'));
    return {
        cover: coverFile ? url(coverFile) : null,
        galeria: files.filter((f) => f !== coverFile).map(url),
    };
}
