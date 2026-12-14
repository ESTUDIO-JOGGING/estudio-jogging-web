// Lista de servicios (Servicios y home). Las animaciones (data-reveal) las maneja InnerFx.
// Texto: "SERVICIOS Y EQUIPO- WEB JOGGING.docx". Tags agregados para enriquecer.
const SERVICIOS = [
    {
        titulo: 'Departamento creativo on demand',
        color: 'crema',
        tags: ['Fee mensual', 'Diseño gráfico', 'Campañas', 'Soporte continuo'],
        texto: 'Funcionamos como el brazo creativo externo de tu marca. Nos integramos a tu equipo para resolver y unificar toda la comunicación: diseño gráfico, piezas para campañas, redes y web, con soporte estratégico continuo. Un equipo completo, sin sumar estructura.',
    },
    {
        titulo: 'Proyectos 3D, CGI y FOOH',
        color: 'naranja',
        tags: ['Modelado 3D', 'CGI', 'FOOH', 'VFX'],
        texto: 'Desarrollamos piezas visuales de alto impacto que rompen el ruido digital. Utilizamos técnicas avanzadas de modelado 3D, efectos visuales e integración real (FOOH) para crear experiencias inmersivas. Garantizamos un estándar técnico superior.',
    },
    {
        titulo: 'Branding',
        color: 'rojo',
        tags: ['Identidad visual', 'Rebranding', 'Manual de marca', 'Packaging'],
        texto: 'Construimos identidades que se reconocen a distancia. Partimos de un concepto claro y lo convertimos en un sistema completo: isologo, paleta, tipografías, reglas de uso y aplicaciones reales en packaging, redes, cartelería y web. Una marca coherente en cualquier soporte.',
    },
    {
        titulo: 'Ecosistemas web',
        color: 'azul',
        tags: ['Sprint de 4 semanas', 'Responsive', 'UX / UI'],
        texto: 'Diseñamos el espacio digital definitivo para tu marca. En un sprint de 4 semanas, creamos páginas web responsivas y personalizadas que combinan identidad visual, funcionalidad y una experiencia de usuario impecable.',
    },
    {
        titulo: 'Social media estratégico',
        color: 'rosa',
        tags: ['Instagram', 'TikTok', 'LinkedIn', 'Reels', 'Fee mensual'],
        texto: 'Elevamos tu presencia digital con una mirada editorial. A través de un fee mensual estructurado, gestionamos tus comunidades (Instagram, TikTok, LinkedIn) integrando estrategia, redacción creativa, diseño gráfico y producción de reels.',
    },
];

export default function ServiceList() {
    return (
        <section className="wrap section">
            <div className="section-head" data-reveal>
                <span className="inner-eyebrow">Lo que hacemos</span>
                <h2 className="section-title section-title--wide">Cinco servicios, un mismo ritmo.</h2>
            </div>
            <ol className="service-list">
                {SERVICIOS.map((s, i) => (
                    <li key={s.titulo} id={`servicio-${i + 1}`} className="service-row" data-reveal>
                        <span className={`service-row__num badge-${s.color}`}>{String(i + 1).padStart(2, '0')}</span>
                        <h3 className="service-row__title">{s.titulo}</h3>
                        <div>
                            <p className="service-row__text">{s.texto}</p>
                            <ul className="chips">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
