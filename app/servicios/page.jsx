import InnerPage from '@/components/InnerPage';
import ServiciosEscritorio from '@/components/ServiciosEscritorio';
import InnerCta from '@/components/InnerCta';
import ServiceList from '@/components/ServiceList';

export const metadata = {
    title: 'Servicios: redes, 3D, CGI, FOOH y web — Estudio Jogging',
    description: 'Departamento creativo on demand, proyectos 3D, CGI y FOOH, branding, ecosistemas web y social media. Conocé qué podemos hacer por tu marca.',
};

// Contenido agregado (derivado del texto de "Equipo"): cómo trabajamos.
const PASOS = [
    { n: '01', t: 'Escuchamos', d: 'Arrancamos por entender tu marca, tu público y lo que querés lograr. Sin fórmulas preestablecidas.' },
    { n: '02', t: 'Imaginamos', d: 'Bajamos ideas a conceptos claros: referencias, guiones, bocetos y dirección de arte.' },
    { n: '03', t: 'Producimos', d: 'Diseño, 3D, rodaje, desarrollo web. Un ensamble de profesionales integrados, a ritmo constante.' },
    { n: '04', t: 'Acompañamos', d: 'Medimos, ajustamos y seguimos. Soporte estratégico continuo para que la marca no pierda coherencia.' },
];

export default function Servicios() {
    return (
        <InnerPage>
            <ServiciosEscritorio
                title={<>¿Qué podemos hacer <br />por tu marca?</>}
                lead="Cinco formas de ponernos en movimiento con vos: un departamento creativo a demanda, 3D de alto impacto, branding, webs a medida y estrategia en redes."
            />

            <ServiceList />

            <section className="panel panel--crema">
                <div className="wrap section">
                    <div className="split">
                        <div className="split__sticky" data-reveal>
                            <span className="inner-eyebrow">Cómo trabajamos</span>
                            <h2 className="section-title">De la escucha a la pantalla.</h2>
                            <p className="section-lead">Acompañamos desde la escucha para diseñar la mejor experiencia posible.</p>
                        </div>
                        <div className="steps">
                            {PASOS.map((p) => (
                                <article key={p.n} className="step-card" data-reveal>
                                    <span className="step-card__n">{p.n}</span>
                                    <h3 className="step-card__t">{p.t}</h3>
                                    <p>{p.d}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <InnerCta />
        </InnerPage>
    );
}
