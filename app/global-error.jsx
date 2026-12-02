'use client';
import { useEffect } from 'react';

// Reemplaza al "Application error" de Next: si la página falla, se recarga sola una vez
// (window.__recargar, definida en layout.jsx) y, si vuelve a fallar, muestra este aviso.
export default function GlobalError({ error }) {
    useEffect(() => {
        console.error(error);
        window.__recargar?.();
    }, [error]);
    return (
        <html lang="es">
            <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0070DC', color: '#F7F8F3', fontFamily: "'Jogging Sans', sans-serif", textAlign: 'center', padding: 24, boxSizing: 'border-box' }}>
                <div>
                    <h1 style={{ margin: '0 0 12px' }}>La página tropezó al cargar.</h1>
                    <p style={{ margin: '0 0 24px' }}>Suele ser la conexión. Probá de nuevo.</p>
                    <button type="button" onClick={() => window.location.reload()} style={{ padding: '14px 28px', border: 0, borderRadius: 999, background: '#F7F8F3', color: '#000', font: 'inherit', cursor: 'pointer' }}>Recargar</button>
                </div>
            </body>
        </html>
    );
}
