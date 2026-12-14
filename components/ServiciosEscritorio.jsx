'use client';
import { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(Draggable);

// Hero de Servicios: el escritorio de Windows (mismo fondo que Nosotros) con una ventana de 2000 por servicio.
// Cada ventana muestra algo real o una animación del servicio; se pueden arrastrar, traer al frente,
// minimizar/cerrar (van a la barra de tareas) y volver a abrir desde la barra. El pie de cada una baja a su servicio.
const VENTANAS = [
    { id: 'redes', titulo: 'Redes.exe', servicio: 'Social media estratégico', n: 5 },
    { id: 'tresd', titulo: '3D.exe', servicio: '3D, CGI y FOOH', n: 2 },
    { id: 'web', titulo: 'Web.exe', servicio: 'Ecosistemas web', n: 4 },
    { id: 'comu', titulo: 'OnDemand.exe', servicio: 'Departamento creativo on demand', n: 1 },
];
const POSTS = ['simplicity-fiestas', 'portsaid-noviembre', 'dermaglos-bruma', 'allo'];

function Contenido({ id }) {
    if (id === 'redes') return (
        <div className="svc-redes">
            {/* grilla de reels reales que sube sola (duplicada para que el loop no salte) */}
            <div className="svc-redes__grilla">
                {[...POSTS, ...POSTS, ...POSTS].map((p, i) => <img key={i} src={`/media/reels/mini/${p}.webp`} alt="" draggable="false" fetchPriority="low" />)}
            </div>
            <span className="svc-redes__like">♥ 1.2k</span>
        </div>
    );
    if (id === 'tresd') return (
        <div className="svc-3d">
            <video src="/media/proyectos/dermaglos/cover-dermaglos.mp4" poster="/media/posters/dermaglos.webp" autoPlay muted loop playsInline aria-hidden="true" />
            <span className="svc-3d__render">Render 100%</span>
        </div>
    );
    if (id === 'web') return (
        <div className="svc-web">
            <div className="svc-web__barra"><span className="svc-web__url">estudiojogging.com</span></div>
            {/* capturas de la home (hero, reel, equipo, servicios, marcas, reels, footer) que se van "scrolleando" */}
            <div className="svc-web__pantalla"><img src="/media/servicios/web-captura.webp" alt="" draggable="false" fetchPriority="low" /></div>
        </div>
    );
    return (
        // chat estilo WhatsApp: el visitante (verde) le escribe al estudio (blanco)
        <div className="svc-wsp">
            <div className="svc-wsp__head">
                <span className="svc-wsp__avatar" />
                <span><b>Estudio Jogging</b><small>en línea</small></span>
            </div>
            <div className="svc-wsp__chat">
                <span className="svc-wsp__msj svc-wsp__msj--yo">Hola! Necesitamos ordenar la comunicación de la marca<small>10:02 <em>✓✓</em></small></span>
                <span className="svc-wsp__msj">¡Hola! Nos encargamos de todo: branding, redes y web 🙌<small>10:03</small></span>
                <span className="svc-wsp__msj svc-wsp__msj--yo">¿Cuándo arrancamos?<small>10:03 <em>✓✓</em></small></span>
                <span className="svc-wsp__msj svc-wsp__escribiendo"><i /><i /><i /></span>
            </div>
        </div>
    );
}

export default function ServiciosEscritorio({ title, lead }) {
    preload('/assets/clutter/fondo.webp?v=3', { as: 'image', fetchPriority: 'high' }); // el fondo, antes que lo de las ventanas
    const ref = useRef(null);
    const [cerradas, setCerradas] = useState([]);
    const [tip, setTip] = useState(true);
    const [hora, setHora] = useState('');

    useEffect(() => {
        const tick = () => setHora(new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }));
        tick();
        const t = setInterval(tick, 30000);
        // las ventanas se arrastran con mouse o con el dedo (en celular también)
        const drags = Draggable.create(ref.current.querySelectorAll('.svc-win'), {
            bounds: ref.current, zIndexBoost: true, cursor: 'grab', activeCursor: 'grabbing',
            dragClickables: false, // los botones y el link de cada ventana siguen funcionando
            onPress() { setTip(false); },
        });
        return () => { clearInterval(t); drags.forEach((d) => d.kill()); };
    }, []);

    const alFrente = (id) => gsap.set(ref.current.querySelector(`.svc-win--${id}`), { zIndex: ++Draggable.zIndex });
    const cerrar = (id) => setCerradas((c) => [...c, id]);
    const abrir = (id) => { setCerradas((c) => c.filter((x) => x !== id)); alFrente(id); };

    return (
        <section className="svc-desk" ref={ref}>
            <div className="svc-desk__head">
                <span className="inner-eyebrow">Servicios</span>
                <h1 className="svc-desk__title">{title}</h1>
                {lead && <p className="svc-desk__lead">{lead}</p>}
            </div>

            {/* en computadora este contenedor no existe para el diseño (display: contents); en celular agrupa las ventanas en cascada */}
            <div className="svc-desk__ventanas">
            {VENTANAS.map((v, i) => (
                <div key={v.id} className={`svc-win svc-win--${v.id}${cerradas.includes(v.id) ? ' is-cerrada' : ''}`} style={{ '--i': i }}>
                    <div className="svc-win__bar">
                        <span>{v.titulo}</span>
                        <button type="button" aria-label={`Minimizar ${v.titulo}`} onClick={() => cerrar(v.id)}>_</button>
                        <button type="button" aria-hidden="true" tabIndex={-1}>□</button>
                        <button type="button" aria-label={`Cerrar ${v.titulo}`} onClick={() => cerrar(v.id)}>×</button>
                    </div>
                    <div className="svc-win__body"><Contenido id={v.id} /></div>
                    <a className="svc-win__status" href={`#servicio-${v.n}`}>
                        <span>{v.servicio}</span><span>Ver servicio ↓</span>
                    </a>
                </div>
            ))}
            </div>

            {tip && <span className="svc-desk__tip" role="note">Tip: arrastrá las ventanas o cerralas con la ×</span>}

            {/* barra de tareas: una pestaña por ventana; la cerrada se vuelve a abrir desde acá */}
            <div className="svc-taskbar">
                <span className="svc-taskbar__inicio">Inicio</span>
                {VENTANAS.map((v) => (
                    <button key={v.id} type="button" className={cerradas.includes(v.id) ? '' : 'is-abierta'} onClick={() => abrir(v.id)}>{v.titulo}</button>
                ))}
                <span className="svc-taskbar__hora">{hora}</span>
            </div>
        </section>
    );
}
