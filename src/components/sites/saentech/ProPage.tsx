import Image from "next/image";
import Link from "next/link";
import { asset } from "./asset";
import { Header } from "./Header";
import { navLinks } from "./links";
import { services } from "./pagesData";
import { ServiceInfo } from "./ServiceInfo";
import { SiteShell } from "./SiteShell";

const downloads = [
  {
    name: "SupRemo",
    logo: "/sites/saentech/img/LOGOTIPO-SUPREMO-1024x410.webp",
    href: "https://www.supremocontrol.com/es/descarga-supremo/windows/",
  },
  {
    name: "AnyDesk",
    logo: "/sites/saentech/img/LOGOTIPO-ANYDESK-1024x410.webp",
    href: "https://anydesk.com/es/downloads/thank-you?dv=win_exe",
  },
  {
    name: "TeamViewer",
    logo: "/sites/saentech/img/LOGOTIPO-TEAM-VIWER-1024x410.webp",
    href: "https://www.teamviewer.com/es/download/macos/",
  },
];

export function ProPage() {
  return (
    <SiteShell>
      <div className="st-top st-top--inner st-top--pro">
        <Header />
        <section className="st-pro-hero">
          <p className="st-pro-hero__kicker">CONOCE NUESTROS SERVICIOS</p>
          <h1 className="st-pro-hero__title">SAENTECH pro</h1>
          <h2 className="st-pro-hero__lead">Redes y seguridad | Software | Audiovisuales | Mantenimiento</h2>
          <ol className="st-pro-list">
            {services.map((s, i) => (
              <li key={s.title}>
                <span className="st-pro-list__icon" aria-hidden="true">
                  {s.glyph}
                </span>
                <span className="st-pro-list__line" aria-hidden="true" />
                <div>
                  <span className="st-pro-list__num">0{i + 1}.</span>
                  <span className="st-pro-list__label">{s.title}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {services.map((s, i) => (
        <section
          key={s.title}
          className={`st-service st-service--${i % 2 ? "gradient" : "navy"}`}
          style={{
            ["--st-service-bg" as string]: `url("${s.image}")`,
            ["--st-service-bg-sm" as string]: `url("${s.image.replace(/\.webp$/, "-960.webp")}")`,
          }}
        >
          <p className="st-service__kicker">0{i + 1}. SERVICIO</p>
          <h3 className="st-service__title">{s.title}</h3>
          <ul className="st-service__list">
            {s.items.map((item) => (
              <li key={item}>
                <span className="st-service__check" aria-hidden="true">
                  {"\ue9f2"}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <ServiceInfo title={s.popupTitle} html={s.popupHtml} variant={i % 2 ? "gradient" : "navy"} />
        </section>
      ))}

      <section className="st-downloads">
        <h2 className="st-outline-title">Área de descarga de software</h2>
        <ul className="st-downloads__grid">
          {downloads.map((d) => (
            <li key={d.name}>
              <Image src={asset(d.logo)} alt={d.name} width={177} height={71} />
              <a href={d.href} target="_blank" rel="noopener noreferrer" className="st-downloads__btn">
                Descargar
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* The source page renders its site menu above the footer */}
      <nav className="st-pagemenu" aria-label="Menú">
        <ul>
          {navLinks.map((l) => (
            <li key={l.label}>
              {l.href.startsWith("/") ? (
                <Link href={l.href} className={l.href === "/saentech-pro/" ? "is-active" : undefined}>
                  {l.label}
                </Link>
              ) : (
                <a href={l.href}>{l.label}</a>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </SiteShell>
  );
}
