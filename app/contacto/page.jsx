import InnerPage from '@/components/InnerPage';
import InnerHero from '@/components/InnerHero';
import { AGENDA_URL, WHATSAPP_URL } from '@/lib/data';

export const metadata = {
    title: 'Contacto — Estudio Jogging',
    description: 'Agendá una charla con Estudio Jogging o escribinos por mail o WhatsApp.',
};

export default function Contacto() {
    return (
        <InnerPage>
            <InnerHero
                color="crema"
                eyebrow="Contacto"
                title={<>¿Empezamos <br />algo juntos?</>}
                lead="Elegí un día y un horario en nuestra agenda y charlamos sobre tu marca. Sin vueltas."
            />
            <section className="wrap section">
                <div className="split">
                    <div className="split__sticky" data-reveal>
                        <span className="inner-eyebrow">Agenda</span>
                        <h2 className="section-title">Reservá una charla.</h2>
                        <p className="section-lead">¿Preferís escribirnos? También estamos acá:</p>
                        <div className="contacto__links">
                            <a href="mailto:estudiojogging@gmail.com" className="pill-btn pill-btn--dark">estudiojogging@gmail.com</a>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn--dark">WhatsApp <span aria-hidden="true">→</span></a>
                        </div>
                    </div>
                    {AGENDA_URL ? (
                        <iframe className="contacto__agenda" src={AGENDA_URL} title="Agenda de Estudio Jogging" loading="lazy" data-reveal />
                    ) : (
                        <div className="contacto__agenda contacto__agenda--vacia" data-reveal>
                            <p>La agenda online está por llegar. Mientras tanto, escribinos y coordinamos.</p>
                        </div>
                    )}
                </div>
            </section>
        </InnerPage>
    );
}
