'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(Flip);

// Hero "mesa desordenada": objetos alrededor del título; los botones los reacomodan con Flip.
// Basado en la demo Creative Clutter (Codegrid): mismos objetos, tamaños (px) y posiciones (% de la mesa).
const SIZES = {
    music: 325, appicon: 100, cd: 300, cursor: 125, dialog: 300, folder: 140, folder2: 140, folder3: 140, folder4: 140,
    paper: 375, passport: 250,
};
// las carpetas extra usan la misma imagen
const SRC = { folder2: 'folder', folder3: 'folder', folder4: 'folder' };

// header: posición del texto (center: el punto es su centro); items: [x %, y %, rotación]
const MODOS = {
    caos: {
        header: { x: 50, y: 47.5, center: true },
        items: {
            music: [-2.5, -2.5, -15], appicon: [20, 15, 5], cd: [72.5, 5, 0], cursor: [72.5, 75, 0],
            dialog: [80, 60, 15], folder: [90, 50, 5],
            folder2: [64, 22, -10], folder3: [75, 18, 8], folder4: [68, 38, 15],
            paper: [5, 15, 10], passport: [9.5, 55, -10],
        },
    },
    orden: {
        header: { x: 70, y: 27, center: false }, // más arriba que la demo: nuestro texto es más alto
        items: {
            music: [70.8, -3.7, 0], appicon: [62, 6, 0], cd: [0, 47.5, 0], cursor: [63.5, 23, 0],
            dialog: [39, 51, 0],
            // 4 carpetas en grilla 2x2 (donde estaba el póster)
            folder: [36.1, 13.2, 0], folder2: [48.6, 13.2, 0], folder3: [36.1, 29.9, 0], folder4: [48.6, 29.9, 0],
            paper: [0, 5, 0], passport: [74.8, 65.2, 0], // pantalón justo debajo del texto
        },
    },
    'montón': { // antes "cuaderno"
        header: { x: 50, y: 47.5, center: true },
        items: {
            music: [45, 0.5, 20], appicon: [65, 70, 25], cd: [27.5, 15, 10], cursor: [75, 35, 0],
            dialog: [30, 57.5, 10], folder: [25, 40, 10],
            folder2: [55, 25, -12], folder3: [60, 40, 18], folder4: [40, 62, -6],
            paper: [10, 10, -30], passport: [16.5, 50, -20],
        },
    },
};

// Bloc de notas estilo Windows (en lugar del papel): el texto se va escribiendo solo, en loop
const NOTAS = 'Pensar en grande...\nDiseñar con ganas...\nAnimar todo...\n';

function Notepad() {
    const [n, setN] = useState(0);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(NOTAS.length); return; }
        let i = 0, t;
        const tick = () => {
            i = i > NOTAS.length ? 0 : i + 1; // al terminar, espera y vuelve a empezar
            setN(Math.min(i, NOTAS.length));
            t = setTimeout(tick, i > NOTAS.length ? 2500 : NOTAS[i - 1] === '\n' ? 600 : 75);
        };
        t = setTimeout(tick, 800);
        return () => clearTimeout(t);
    }, []);
    return (
        <div className="notepad" aria-hidden="true">
            <div className="notepad__bar"><span>Sin título - Bloc de notas</span><i>_</i><i>□</i><i>×</i></div>
            <div className="notepad__menu"><span>Archivo</span><span>Edición</span><span>Formato</span><span>Ver</span><span>Ayuda</span></div>
            <div className="notepad__body"><pre>{NOTAS.slice(0, n)}<b className="notepad__caret">|</b></pre><div className="notepad__scroll" /></div>
        </div>
    );
}

export default function ClutterHero({ title, lead }) {
    const deskRef = useRef(null);
    const headRef = useRef(null);
    const modoRef = useRef('caos');
    const [modo, setModo] = useState('caos');

    const layout = (m) => {
        const desk = deskRef.current;
        const head = headRef.current;
        const w = desk.offsetWidth;
        const h = desk.offsetHeight;
        const { header, items } = MODOS[m];
        const mobile = w < 1000; // en pantallas chicas el texto queda siempre al centro
        const center = mobile || header.center;
        gsap.set(head, {
            // sin pasarse del borde derecho (en 'orden' el texto va a la derecha)
            x: Math.min(((mobile ? 50 : header.x) / 100) * w - (center ? head.offsetWidth / 2 : 0), w - head.offsetWidth - 32),
            y: ((mobile ? 47.5 : header.y) / 100) * h - (center ? head.offsetHeight / 2 : 0),
        });
        Object.entries(items).forEach(([id, [x, y, rotation]]) => {
            gsap.set(desk.querySelector(`[data-id="${id}"]`), { x: (x / 100) * w, y: (y / 100) * h, width: SIZES[id], height: SIZES[id], rotation });
        });
    };

    useEffect(() => {
        layout(modoRef.current);
        const onResize = () => layout(modoRef.current);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const cambiar = (m) => {
        if (m === modoRef.current) return;
        const state = Flip.getState([headRef.current, ...deskRef.current.querySelectorAll('.clutter__item')]);
        layout(m);
        Flip.from(state, { duration: 1.25, ease: 'power3.inOut', stagger: { amount: 0.1, from: 'center' }, absolute: true });
        modoRef.current = m;
        setModo(m);
    };

    return (
        <section className="clutter">
            <div className="clutter__desk" ref={deskRef}>
                <div className="clutter__head" ref={headRef}>
                    <span className="inner-eyebrow">Nosotros</span>
                    <h1 className="clutter__title">{title}</h1>
                    {lead && <p className="clutter__lead">{lead}</p>}
                </div>
                {Object.keys(SIZES).map((id) => (
                    <div key={id} data-id={id} className="clutter__item">
                        {id === 'paper' ? <Notepad />
                            : id === 'passport' ? <div className="clutter__pantalon" aria-hidden="true" />
                            : <img src={`/assets/clutter/${SRC[id] || id}.webp`} alt="" aria-hidden="true" draggable="false" />}
                    </div>
                ))}
            </div>
            <div className="clutter__modos">
                {Object.keys(MODOS).map((m) => (
                    <button key={m} type="button" className={m === modo ? 'is-active' : ''} onClick={() => cambiar(m)}>{m}</button>
                ))}
            </div>
        </section>
    );
}
