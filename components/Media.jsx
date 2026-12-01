'use client';
import { useEffect, useRef } from 'react';

// Video que no descarga nada hasta que está por entrar en pantalla: ahí arranca (en silencio y en loop)
// y se pausa cuando sale. Así una página con varias portadas o piezas en video no las baja todas de entrada.
function VideoDiferido({ src, poster, className, alt }) {
    const ref = useRef(null);
    useEffect(() => {
        const v = ref.current;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) v.play().catch(() => { });
            else v.pause();
        }, { rootMargin: '300px 0px' });
        io.observe(v);
        return () => io.disconnect();
    }, []);
    return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="none" aria-label={alt} />;
}

// Imagen o video según extensión; sin src => placeholder.
export default function Media({ src, alt = '', className = '', label }) {
    if (!src) {
        return (
            <div className={`media-placeholder ${className}`} aria-label={alt}>
                <span>{label || 'imagen próximamente'}</span>
            </div>
        );
    }
    if (/\.(mp4|webm)$/i.test(src)) {
        // portadas en video: muestran al instante su primer cuadro (public/media/posters/<slug>.webp) mientras carga
        const slug = src.match(/\/media\/proyectos\/([^/]+)\/cover-/)?.[1];
        return <VideoDiferido className={className} src={src} poster={slug ? `/media/posters/${slug}.webp` : undefined} alt={alt} />;
    }
    return <img className={className} src={src} alt={alt} loading="lazy" />;
}
