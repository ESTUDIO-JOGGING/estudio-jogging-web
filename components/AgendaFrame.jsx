'use client';
import { useState } from 'react';

// Agenda de Google con aviso de "Cargando agenda…" que se va cuando el iframe terminó de cargar
// (el calendario de Google tiene fondo transparente: un fondo fijo se seguiría viendo detrás).
export default function AgendaFrame({ src }) {
    const [lista, setLista] = useState(false);
    return (
        <div className={`contacto__agenda-box${lista ? ' is-lista' : ''}`} data-reveal>
            {!lista && <span className="contacto__cargando" aria-hidden="true"><i />Cargando agenda…</span>}
            <iframe className="contacto__agenda" src={src} title="Agenda de Estudio Jogging" onLoad={() => setLista(true)} />
        </div>
    );
}
