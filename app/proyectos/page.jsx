import InnerPage from '@/components/InnerPage';
import Showreel from '@/components/Showreel';
import InnerCta from '@/components/InnerCta';
import ProjectGrid from '@/components/ProjectGrid';
import ReelsSection from '@/components/ReelsSection';
import { PROYECTOS, CATEGORIAS } from '@/lib/proyectos';
import { getMedia } from '@/lib/media';

export const metadata = {
    title: 'Proyectos de 3D, CGI, FOOH y branding — Estudio Jogging',
    description: 'Conocé los proyectos que creamos para Dermaglós, Portsaid, Panalab, LAR y otras marcas: 3D, CGI, FOOH, branding y dirección de arte.',
};

export default function Proyectos() {
    const items = PROYECTOS.map((p) => ({ ...p, cover: getMedia(p.slug).cover }));
    return (
        <InnerPage>
            {/* hero: el reel del estudio (el mismo de la home) con el texto encima, abajo a la izquierda */}
            <Showreel>
                <span className="inner-eyebrow">Proyectos</span>
                <h1 className="showreel__title">Lo que creamos <br />para otras marcas.</h1>
                <p className="showreel__lead">3D, FOOH, CGI y branding. Ideas que salen de la pantalla y se meten en la ciudad, en el packaging y en la conversación.</p>
            </Showreel>
            <section className="wrap section">
                <ProjectGrid items={items} categorias={CATEGORIAS} />
            </section>
            <ReelsSection />
            <InnerCta title="¿Tu marca es la próxima?" />
        </InnerPage>
    );
}
