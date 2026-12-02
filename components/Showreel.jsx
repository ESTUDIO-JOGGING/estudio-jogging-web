'use client';
import { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';

// Reel del estudio: arranca en silencio cuando entra en pantalla; clic para activar el sonido.
// children (opcional): texto que va encima del video, abajo a la izquierda (lo usa el hero de Proyectos)
export default function Showreel({ children }) {
    // como hero (Proyectos) su imagen es lo primero que se ve; en la home está más abajo y no se adelanta nada
    if (children) preload('/media/showreel/reel-jogging.jpg', { as: 'image', fetchPriority: 'high' });
    const videoRef = useRef(null);
    const [sound, setSound] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) video.play().catch(() => { });
            else video.pause();
        }, { threshold: 0.1 });
        io.observe(video);
        return () => io.disconnect();
    }, []);

    const toggleSound = () => {
        const video = videoRef.current;
        video.muted = sound;
        if (!sound) {
            // ponytail: frena la música del hero para que no se pisen; no sincroniza su botón
            document.querySelectorAll('audio').forEach((a) => a.pause());
            video.play().catch(() => { });
        }
        setSound(!sound);
    };

    return (
        <section className={`showreel-section${children ? ' showreel-section--hero' : ''}`} id="showreel-section">
            <video
                ref={videoRef}
                className="showreel__video"
                poster="/media/showreel/reel-jogging.jpg"
                muted
                loop
                playsInline
                preload="none" /* son 6 a 11 MB: se descarga recién cuando entra en pantalla */
                aria-label="Reel de Estudio Jogging"
                onClick={toggleSound}
            >
                {/* versión más liviana en celular */}
                <source media="(max-width: 768px)" src="/media/showreel/reel-jogging-1280.mp4" type="video/mp4" />
                <source src="/media/showreel/reel-jogging.mp4" type="video/mp4" />
            </video>
            {children && <div className="showreel__overlay">{children}</div>}
            <button type="button" className="showreel__sound" onClick={toggleSound}>
                {sound ? 'Sonido off' : 'Sonido on'}
            </button>
        </section>
    );
}
