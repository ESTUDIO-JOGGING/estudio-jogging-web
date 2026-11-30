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
        return <video className={className} src={src} poster={slug ? `/media/posters/${slug}.webp` : undefined} autoPlay muted loop playsInline aria-label={alt} />;
    }
    return <img className={className} src={src} alt={alt} loading="lazy" />;
}
