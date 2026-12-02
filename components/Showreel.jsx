'use client';
import { useEffect, useRef, useState } from 'react';

// Reel del estudio: arranca en silencio cuando entra en pantalla; clic para activar el sonido.
// children (opcional): texto que va encima del video, abajo a la izquierda (lo usa el hero de Proyectos)
export default function Showreel({ children }) {
    const videoRef = useRef(null);
    const [sound, setSound] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) video.play().catch(() => { });
            else video.pause();
        }, { threshold: 0.25 });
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
                preload="metadata"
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
