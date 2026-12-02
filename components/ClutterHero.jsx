'use client';
import { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(Flip, Draggable);

// Hero "mesa desordenada": objetos alrededor del título; los botones los reacomodan con Flip.
// Basado en la demo Creative Clutter (Codegrid): mismos objetos, tamaños (px) y posiciones (% de la mesa).
const SIZES = {
    cd: 300, dialog: 250, folder: 140, folder2: 140, folder3: 140, folder4: 140,
    paper: 375, passport: 250, mate: 108, medialuna: 130, // múltiplos exactos de su grilla de píxeles (18 y 26 cuadros)
};
// las carpetas extra usan la misma imagen
const SRC = { folder2: 'folder', folder3: 'folder', folder4: 'folder' };

// header: posición del texto (center: el punto es su centro); items: [x %, y %, rotación]
const MODOS = {
    caos: {
        header: { x: 50, y: 47.5, center: true },
        items: {
            cd: [72.5, 5, 0],
            dialog: [80, 60, 15], folder: [90, 50, 5],
            folder2: [64, 22, -10], folder3: [75, 18, 8], folder4: [68, 38, 15],
            paper: [5, 15, 10], passport: [9.5, 55, -10],
            mate: [30, 72, -8], medialuna: [60, 70, -6],
        },
    },
    orden: {
        header: { x: 70, y: 27, center: false }, // más arriba que la demo: nuestro texto es más alto
        items: {
            cd: [0, 47.5, 0],
            dialog: [39, 51, 0],
            // 4 carpetas en grilla 2x2 (donde estaba el póster)
            folder: [36.1, 13.2, 0], folder2: [48.6, 13.2, 0], folder3: [36.1, 29.9, 0], folder4: [48.6, 29.9, 0],
            paper: [0, 5, 0], passport: [74.8, 65.2, 0], // pantalón justo debajo del texto
            // mate y medialuna: tercera columna junto a las carpetas, como íconos de escritorio
            mate: [61.1, 14, 0], medialuna: [60.8, 30.2, 0],
        },
    },
};

// Celular: los objetos van achicados (escala k) en una franja arriba del texto y otra abajo, sin tapar nada.
// [centro x %, centro y %, rotación]
const MOVIL = {
    caos: {
        paper: [30, 17, -7], cd: [79, 16, 9], folder: [57, 25, -10], folder2: [9, 27, 12],
        passport: [22, 74, -6], dialog: [73, 70, 8], mate: [47, 81, 12], medialuna: [84, 82, -10],
        folder3: [8, 86, 8], folder4: [88, 66, -8],
    },
    orden: {
        paper: [29, 17, 0], cd: [78, 17, 0],
        folder: [14, 68, 0], folder2: [38, 68, 0], folder3: [62, 68, 0], folder4: [86, 68, 0],
        passport: [19, 80, 0], mate: [45, 80, 0], medialuna: [63, 80, 0], dialog: [84, 80, 0],
    },
};

// Bloc de notas estilo Windows (en lugar del papel): el texto se va escribiendo solo, en loop
// el texto y, debajo, una nube dibujada con caracteres
const NOTAS = `Hicimos esta nube para invitarte a imaginar.

     .--.
  .-(    ).
 (___.__)__)`;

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

// 'orden' en px, como una grilla real: todo arranca en la misma línea de arriba (T) con el mismo aire (G).
//   derecha: el texto arriba y el pantalón abajo, apoyado cerca del borde inferior
//   izquierda: ver abajo (bloc + CD | carpetas, mate, medialuna y Figma)
// Cada objeto se ubica por el centro de su dibujo (las imágenes van centradas en su caja con object-fit: contain).
// ponytail: si la pantalla es angosta y la grilla no entra, devuelve null y se usan los % de MODOS.orden.
function ordenGrilla(desk, head, w, h) {
    const T = 96, G = 32; // T: debajo del logo
    const items = {};
    const put = (id, cx, cy, size = SIZES[id]) => { items[id] = { x: cx - size / 2, y: cy - size / 2, size }; };
    // por el borde de arriba a la izquierda del dibujo (ancho dw, alto dh) en una caja cuadrada de lado size
    const putTL = (id, x, y, dw, dh, size) => put(id, x + dw / 2, y + dh / 2, size);

    // derecha
    const headX = Math.min(0.7 * w, w - head.offsetWidth - 32);
    const hc = headX + head.offsetWidth / 2;
    const headY = T;
    const headBottom = headY + head.offsetHeight;
    const pantsH = Math.min(SIZES.passport * 474 / 572, h - 24 - (headBottom + 16)); // en pantallas bajas se achica
    const pantsTop = Math.max(headBottom + 16, h - 24 - pantsH);
    put('passport', hc, pantsTop + pantsH / 2, pantsH * 572 / 474);

    // izquierda (como la acomodó Andrea): bloc de notas con el CD grande abajo; en el medio las 4 carpetas en
    // grilla 2x2 con el mate y la medialuna a la derecha de la fila de abajo, y la ventana de Figma centrada debajo
    const L = 56, col = SIZES.paper;
    const notaH = desk.querySelector('.notepad').offsetHeight;
    const NT = T + 44; // el bloc arranca un poco más abajo que el texto
    put('paper', L + col / 2, NT + notaH / 2);
    const cdTop = NT + notaH + 48, cd = Math.min(320, h - 24 - cdTop);
    put('cd', L + col / 2, cdTop + cd / 2, cd);

    // grupo del medio, centrado entre el bloc y el texto; k lo achica si no entra
    const libre0 = L + col + G, libre1 = headX - G;
    const k = Math.min(1, (libre1 - libre0) / 458);
    if (k < 0.6) return null;
    const cw = 112 * k, ch = cw * 628 / 800, gap = 16 * k, r = cw / 140; // r: escala respecto de la carpeta de 140
    const mateW = SIZES.mate * r * 17 / 18, mlW = SIZES.medialuna * r;
    const grupoW = 2 * cw + gap + 20 * k + mateW + 12 * k + mlW;
    const gx0 = (libre0 + libre1) / 2 - grupoW / 2;
    [['folder', 'folder2'], ['folder3', 'folder4']].forEach((fila, f) =>
        fila.forEach((id, c) => put(id, gx0 + c * (cw + gap) + cw / 2, NT + f * (ch + gap) + ch / 2, SIZES[id] * r)));
    const fila2 = NT + ch + gap + ch / 2; // centro vertical de la fila de abajo
    const mx = gx0 + 2 * cw + gap + 20 * k;
    put('mate', mx + mateW / 2, fila2, SIZES.mate * r);
    put('medialuna', mx + mateW + 12 * k + mlW / 2, fila2, SIZES.medialuna * r);
    const fW = 300 * k, fH = fW * 450 / 800;
    putTL('dialog', gx0 + grupoW / 2 - fW / 2, NT + 2 * ch + gap + 48 * k, fW, fH, fW);

    return { headX, headY, items };
}

export default function ClutterHero({ title, lead }) {
    preload('/assets/clutter/fondo.webp?v=3', { as: 'image', fetchPriority: 'high' });
    const deskRef = useRef(null);
    const headRef = useRef(null);
    const modoRef = useRef('caos');
    const [modo, setModo] = useState('caos');
    const [tip, setTip] = useState(true); // globito de ayuda hasta que alguien arrastra algo

    const layout = (m) => {
        const desk = deskRef.current;
        const head = headRef.current;
        const w = desk.offsetWidth;
        const h = desk.offsetHeight;
        const { header, items } = MODOS[m];
        const mobile = w < 1000; // en pantallas chicas el texto queda siempre al centro
        const center = mobile || header.center;
        if (mobile) {
            // texto centrado y objetos chicos alrededor: se escalan (no se achica la caja) para que el bloc
            // de notas y la ventana de Figma mantengan sus letras proporcionadas
            const k = Math.min(0.55, w / 900);
            gsap.set(head, { x: (w - head.offsetWidth) / 2, y: 0.47 * h - head.offsetHeight / 2 });
            Object.entries(MOVIL[m]).forEach(([id, [cx, cy, rotation]]) => {
                const size = SIZES[id];
                gsap.set(desk.querySelector(`[data-id="${id}"]`), { x: (cx / 100) * w - size / 2, y: (cy / 100) * h - size / 2, width: size, height: size, scale: k, rotation });
            });
            return;
        }
        const grilla = m === 'orden' && ordenGrilla(desk, head, w, h);
        if (grilla) {
            gsap.set(head, { x: grilla.headX, y: grilla.headY });
            Object.entries(grilla.items).forEach(([id, { x, y, size }]) => {
                gsap.set(desk.querySelector(`[data-id="${id}"]`), { x, y, width: size, height: size, scale: 1, rotation: 0 });
            });
            return;
        }
        gsap.set(head, {
            // sin pasarse del borde derecho (en 'orden' el texto va a la derecha)
            x: Math.min(((mobile ? 50 : header.x) / 100) * w - (center ? head.offsetWidth / 2 : 0), w - head.offsetWidth - 32),
            y: ((mobile ? 47.5 : header.y) / 100) * h - (center ? head.offsetHeight / 2 : 0),
        });
        Object.entries(items).forEach(([id, [x, y, rotation]]) => {
            gsap.set(desk.querySelector(`[data-id="${id}"]`), { x: (x / 100) * w, y: (y / 100) * h, width: SIZES[id], height: SIZES[id], scale: 1, rotation });
        });
    };

    useEffect(() => {
        layout(modoRef.current);
        // recién acomodada se muestra: antes de esto los objetos están todos apilados arriba a la izquierda
        deskRef.current.parentElement.classList.add('is-lista');
        // en celular, al scrollear se esconde la barra del navegador y eso dispara "resize": solo se reacomoda
        // si cambia el ancho, así no se pierde lo que alguien arrastró
        let ancho = window.innerWidth;
        const onResize = () => { if (window.innerWidth === ancho) return; ancho = window.innerWidth; layout(modoRef.current); };
        window.addEventListener('resize', onResize);
        // cada objeto se puede agarrar y dejar donde uno quiera, con mouse o con el dedo.
        // Al cambiar de modo, layout() los vuelve a acomodar.
        const puede = true;
        // invitación a tocar: el mate, la medialuna y una carpeta tiemblan un poquito (sobre la imagen de adentro,
        // para no pisar la rotación de cada modo), 3 veces y hasta que alguien arrastre algo
        const temblor = puede && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? gsap.timeline({ delay: 2.5, repeat: 2, repeatDelay: 7 })
                .to(deskRef.current.querySelectorAll('[data-id="mate"] img, [data-id="medialuna"] img, [data-id="folder2"] img'),
                    { rotation: 9, duration: 0.08, yoyo: true, repeat: 5, ease: 'sine.inOut', stagger: 0.18 })
            : null;
        const drags = puede
            ? Draggable.create(deskRef.current.querySelectorAll('.clutter__item'), {
                bounds: deskRef.current,
                zIndexBoost: true, // el que se agarra pasa adelante
                cursor: 'grab',
                activeCursor: 'grabbing',
                onPress() { setTip(false); temblor?.progress(1).kill(); },
            })
            : [];
        return () => {
            window.removeEventListener('resize', onResize);
            drags.forEach((d) => d.kill());
            temblor?.kill();
        };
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
                {tip && <span className="clutter__tip" role="note">Tip: arrastrá los objetos y armá tu escritorio</span>}
            </div>
        </section>
    );
}
