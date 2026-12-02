import InnerPage from '@/components/InnerPage';

export const metadata = { title: 'Página no encontrada — Estudio Jogging', robots: { index: false }, alternates: { canonical: null } };

// 404 con la estética del escritorio de Windows del sitio (Nosotros / Servicios)
export default function NotFound() {
    return (
        <InnerPage>
            <section className="pagina-404">
                <div className="pagina-404__ventana" role="alertdialog" aria-labelledby="titulo-404">
                    <div className="svc-win__bar"><span>Error 404</span></div>
                    <div className="pagina-404__cuerpo">
                        <span className="pagina-404__x" aria-hidden="true">×</span>
                        <div>
                            <h1 id="titulo-404">Esta página salió a correr y no volvió.</h1>
                            <p>La dirección no existe o cambió de lugar.</p>
                        </div>
                    </div>
                    <div className="pagina-404__botones">
                        <a href="/">Ir al inicio</a>
                        <a href="/contacto">Contacto</a>
                    </div>
                </div>
            </section>
        </InnerPage>
    );
}
