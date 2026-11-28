import Image from "next/image";
import { Catalog } from "./Catalog";
import { Header } from "./Header";
import { HeroSlider } from "./HeroSlider";
import { brandGrid, catalogIntro, catalogProducts, catalogSlides, CATALOG_INITIAL } from "./pagesData";
import { SiteShell } from "./SiteShell";

export function CatalogPage() {
  return (
    <SiteShell>
      <div className="st-top st-top--inner st-top--catalog">
        <Header />
        <section className="st-cat-hero">
          <HeroSlider slides={catalogSlides} variant="catalog" />
          <div className="st-cat-hero__copy">
            <p className="st-cat-hero__kicker">Nuestros productos</p>
            <h1 className="st-cat-hero__title">Catálogo</h1>
            {catalogIntro.map((p) => (
              <h2 key={p.slice(0, 20)} className="st-cat-hero__text">
                {p}
              </h2>
            ))}
          </div>
        </section>
      </div>

      <section className="st-catalog-section st-catalog-section--page">
        <h2 className="st-outline-title">Nuestro catálogo</h2>
        <h3 className="st-subtitle">Disponemos de productos de última generación</h3>
        <Catalog products={catalogProducts} initial={CATALOG_INITIAL} />
      </section>

      <section className="st-brandgrid">
        <h2 className="st-outline-title">marcas líderes</h2>
        <h3 className="st-subtitle">que trabajan y confían en nosotros</h3>
        <ul className="st-brandgrid__list">
          {brandGrid.map((l) => (
            <li key={l.src}>
              <Image src={l.src} alt={l.alt} width={150} height={60} />
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
