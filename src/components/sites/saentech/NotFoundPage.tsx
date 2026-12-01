import { Header } from "./Header";
import { CircleCta } from "./shared";
import { SiteShell } from "./SiteShell";

export function NotFoundPage() {
  return (
    <SiteShell>
      <div className="st-top st-top--inner">
        <Header />
        <section className="st-notfound">
          <p className="st-notfound__code">404</p>
          <h1 className="st-notfound__title">Página no encontrada</h1>
          <p className="st-notfound__text">La página que buscas no existe o ha cambiado de dirección.</p>
          <div className="st-notfound__actions">
            <CircleCta href="/" label="Volver al inicio" variant="navy" />
            <CircleCta href="/catalogo/" label="Ver catálogo" variant="navy" />
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
