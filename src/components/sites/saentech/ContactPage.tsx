import { ContactForm } from "./ContactForm";
import { Header } from "./Header";
import { ClockIcon, PhoneIcon, PinIcon } from "./icons";
import { contactInfo } from "./links";
import { SocialIcons } from "./shared";
import { SiteShell } from "./SiteShell";

const MAP_SRC =
  "https://maps.google.com/maps?q=Los%20Majuelos%2C%20C.%20Tijarafe%2C%2023%2C%2038108%20La%20Laguna%2C%20Santa%20Cruz%20de%20Tenerife&t=m&z=12&output=embed&iwloc=near";

const steps = [
  {
    title: "Contáctanos",
    text: "Facilítanos tus datos a través del botón o por medio de nuestro chat. Uno de nuestros comerciales se pondrá en contacto contigo para asistirte en todo el proceso de compra.",
  },
  {
    title: "Completa el Formulario",
    text: "Rellena nuestro formulario con tus datos para procesar tu compra. Es rápido y fácil, y te aseguramos que tu información estará segura.",
  },
  {
    title: "¡Compra Confirmada!",
    text: "¡Listo! Una vez confirmado, podrás acceder a nuestra área de clientes para gestionar tu compra y disfrutar de todos nuestros servicios.",
  },
];

export function ContactPage() {
  return (
    <SiteShell>
      <div className="st-top">
        <Header />
        <section className="st-contact-hero">
          <div className="st-contact-hero__map">
            <iframe
              src={MAP_SRC}
              title="Los Majuelos, C. Tijarafe, 23, 38108 La Laguna, Santa Cruz de Tenerife"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="st-contact-hero__copy">
            <SocialIcons className="st-social--hero" />
            <p className="st-contact-hero__kicker">Te ayudamos</p>
            <h1 className="st-contact-hero__title">Datos de contacto</h1>
            <p className="st-contact-hero__lead">
              Si tienes cualquier duda, consulta o necesitas más información sobre nuestros servicios, no dudes en
              ponerte en contacto con nosotros.
            </p>
            <ul className="st-contact-hero__info">
              <li>
                <PhoneIcon /> <a href="tel:922616266">{contactInfo.phone}</a>
              </li>
              <li>
                <ClockIcon /> {contactInfo.hours}
              </li>
              <li>
                <PinIcon /> {contactInfo.address}
              </li>
            </ul>
          </div>
        </section>
      </div>

      <section className="st-contact-main">
        <h2 className="st-contact-main__title">¿Quieres comprar nuestros productos?</h2>
        <p className="st-contact-main__lead">Date de alta con nosotros en 3 sencillos pasos</p>
        <ol className="st-contact-steps">
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <ContactForm />
      </section>
    </SiteShell>
  );
}
