import { asset } from "./asset";
import { Header } from "./Header";
import { team } from "./pagesData";
import { ResponsiveImg } from "./ResponsiveImg";
import { RotatingHeadline } from "./RotatingHeadline";
import { CircleCta, SocialIcons } from "./shared";
import { SiteShell } from "./SiteShell";

function MailIcon() {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
      <path d="M464 64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm0 48v40.805c-22.422 18.259-58.168 46.651-134.587 106.49-16.841 13.247-50.201 45.072-73.413 44.701-23.208.375-56.579-31.459-73.413-44.701C106.18 199.465 70.425 171.067 48 152.805V112h416zM48 400V214.398c22.914 18.251 55.409 43.862 104.938 82.646 21.857 17.205 60.134 55.186 103.062 54.955 42.717.231 80.509-37.199 103.053-54.947 49.528-38.783 82.032-64.401 104.947-82.653V400H48z" />
    </svg>
  );
}

export function AboutPage() {
  return (
    <SiteShell>
      <div className="st-top st-top--inner st-top--about">
        <Header />
        <section className="st-about">
          <div className="st-about__robot">
            <ResponsiveImg
              className="st-about__robot-img"
              src={asset("/sites/saentech/img/robotMesa-de-trabajo-9.webp")}
              width={1159}
              height={1487}
              variants={[580]}
              sizes="(max-width: 1024px) min(calc(100vw - 40px), 560px), 720px"
              alt=""
              fetchPriority="high"
            />
            <RotatingHeadline />
          </div>
          <div className="st-about__copy">
            <SocialIcons className="st-social--hero" />
            <p className="st-about__kicker">Equipo a tu disposición</p>
            <h1 className="st-about__title">Sobre Nosotros</h1>
            <h2 className="st-about__lead">
              Contamos con un equipo comprometido, instalaciones de más de 500 metros cuadrados y disponemos un gran
              servicio de pre-venta, post-venta y servicio técnico profesional.
            </h2>
            <CircleCta href="#equipo" label="Ver equipo" variant="navy" />
          </div>
          <div className="st-mission">
            <h2 className="st-mission__title">Misión</h2>
            <span className="st-mission__line" aria-hidden="true" />
            <div className="st-mission__text">
              <p>
                Nuestra misión es ofrecer a empresas, tanto grandes como pequeñas, soluciones tecnológicas de calidad
                al mejor precio, garantizando un servicio cercano, eficiente y personalizado.
              </p>
              <p>
                Somos una empresa 100 % canaria, formada por un equipo local comprometido con el desarrollo económico y
                tecnológico de nuestras islas, apostando siempre por la excelencia y la confianza que nuestros clientes
                merecen.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="st-team" id="equipo">
        <h2 className="st-outline-title">Profesionales A TU SERVICIO</h2>
        <h3 className="st-subtitle">con más de 15 años en el sector tecnológico</h3>
        <ul className="st-team__grid">
          {team.map((m) => (
            <li key={m.name} className="st-team__card" tabIndex={0}>
              <ResponsiveImg src={m.img} width={351} height={501} variants={[276]} sizes="276px" alt={m.name} loading="lazy" />
              <div className="st-team__info">
                <span className="st-team__name">{m.name}</span>
                <h3 className="st-team__role">{m.role}</h3>
                <a href={`mailto:${m.email}`} className="st-team__mail" aria-label={`Escribir a ${m.name}`}>
                  <MailIcon />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
