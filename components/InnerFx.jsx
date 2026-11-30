'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';

// Animaciones de las páginas internas, por atributo:
//   [data-hero-in]  entra al cargar (stagger)
//   [data-reveal]   fade + subida al entrar en pantalla
//   [data-words]    las palabras se encienden con el scroll (manifiesto)
//   [data-drift]    tira más ancha que la pantalla: se desliza con el scroll hasta su final (solo desktop)
//                   y se arrastra con el mouse; al arrastrarla deja de moverse sola
export default function InnerFx() {
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin);
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const ctx = gsap.context(() => {
            // Manifiesto: partir en palabras (siempre, así el texto final queda igual con o sin motion)
            document.querySelectorAll('[data-words]').forEach((el) => {
                if (el.dataset.split) return;
                el.dataset.split = '1';
                el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="word">${w}</span>`).join(' ');
            });

            if (reduce) return;

            gsap.from('[data-hero-in]', { y: 60, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.1 });

            ScrollTrigger.batch('[data-reveal]', {
                start: 'top 88%',
                once: true,
                onEnter: (els) => gsap.fromTo(els, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1 }),
            });
            gsap.set('[data-reveal]', { opacity: 0 });

            document.querySelectorAll('[data-words]').forEach((el) => {
                gsap.fromTo(el.querySelectorAll('.word'), { opacity: 0.15 }, {
                    opacity: 1, stagger: 0.1, ease: 'none',
                    scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
                });
            });

            // en celular la tira se desliza con el dedo (CSS), no con el scroll
            if (!window.matchMedia('(max-width: 768px)').matches) document.querySelectorAll('[data-drift]').forEach((el) => {
                const fin = () => -Math.max(0, el.scrollWidth - el.parentElement.clientWidth); // termina justo en el margen, sin espacio vacío
                const drift = gsap.to(el, {
                    x: fin,
                    ease: 'none',
                    scrollTrigger: { trigger: el, start: 'top bottom', end: 'center 45%', scrub: true, invalidateOnRefresh: true }, // llega al final con la tira todavía a la vista
                });
                Draggable.create(el, {
                    type: 'x',
                    inertia: true,
                    cursor: 'grab', // manito abierta; cerrada mientras se arrastra
                    activeCursor: 'grabbing',
                    bounds: { minX: fin(), maxX: 0 }, // mismos topes: nunca queda espacio vacío
                    onPress() { drift.scrollTrigger?.kill(); this.applyBounds({ minX: fin(), maxX: 0 }); },
                });
            });
        });

        return () => { ctx.revert(); };
    }, []);

    return null;
}
