import InnerPage from '@/components/InnerPage';
import { preconnect } from 'react-dom';
import AgendaFrame from '@/components/AgendaFrame';
import { AGENDA_URL, WHATSAPP_URL } from '@/lib/data';

export const metadata = {
    title: 'Contacto: reservá una charla — Estudio Jogging',
    description: 'Agendá una charla con Estudio Jogging o escribinos por mail o WhatsApp. Contanos tu proyecto.',
};

export default function Contacto() {
    // la agenda de Google es lo más pesado de la página: se abre la conexión con sus servidores apenas carga el HTML
    if (AGENDA_URL) {
        preconnect('https://calendar.google.com');
        preconnect('https://www.gstatic.com', { crossOrigin: 'anonymous' });
        preconnect('https://fonts.gstatic.com', { crossOrigin: 'anonymous' });
    }
    return (
        <InnerPage>
            {/* sin hero: la agenda es lo primero que se ve, sobre un cielo lofi animado
                (como las pantallas del escritorio de la home) con las nubes del sitio */}
            <div className="contacto-lofi">
            <div className="contacto-lofi__cielo" aria-hidden="true">
                <img className="contacto-lofi__nube contacto-lofi__nube--1" src="/assets/Nubes/2nube-comic.svg" alt="" />
                <img className="contacto-lofi__nube contacto-lofi__nube--2" src="/assets/Nubes/4nube-comic.svg" alt="" />
                <img className="contacto-lofi__nube contacto-lofi__nube--3" src="/assets/Nubes/3nube-comic.svg" alt="" />
                <img className="contacto-lofi__nube contacto-lofi__nube--4" src="/assets/Nubes/6nube-comic.svg" alt="" />
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <span key={i} className={`contacto-lofi__brillo contacto-lofi__brillo--${i}`} />)}
                <svg className="contacto-lofi__lomas" viewBox="0 0 1440 260" preserveAspectRatio="none">
                    <path d="M0 150 C 240 70 420 70 640 130 S 1080 200 1440 110 V260 H0 Z" fill="#ffd9c2" />
                    <path d="M0 200 C 300 140 520 160 760 200 S 1200 230 1440 180 V260 H0 Z" fill="#fbc3d2" />
                </svg>
            </div>
            <section className="wrap section contacto">
                <div className="split">
                    <div className="split__sticky" data-reveal>
                        <span className="inner-eyebrow">Contacto</span>
                        <h1 className="section-title">Reservá una charla.</h1>
                        <p className="section-lead">¿Preferís escribirnos? También estamos acá:</p>
                        <div className="contacto__links">
                            <a href="mailto:estudiojogging@gmail.com" className="pill-btn pill-btn--dark">estudiojogging@gmail.com</a>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn--dark">WhatsApp <span aria-hidden="true">→</span></a>
                        </div>
                    </div>
                    {AGENDA_URL ? (
                        <AgendaFrame src={AGENDA_URL} />
                    ) : (
                        <div className="contacto__agenda contacto__agenda--vacia" data-reveal>
                            <p>La agenda online está por llegar. Mientras tanto, escribinos y coordinamos.</p>
                        </div>
                    )}
                </div>
            </section>
            </div>
        </InnerPage>
    );
}
