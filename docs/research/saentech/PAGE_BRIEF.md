# saentech.com — page brief

Source: https://www.saentech.com/ (WordPress + Elementor + Smart Slider 3)
Local route: `/` → `src/app/page.tsx` → `src/components/sites/saentech/SaentechHome.tsx`
Assets: `public/sites/saentech/{fonts,img,icons,logos,products,slides}`

## Tokens
- Lime `#BDD346`, navy `#1E3A5F`, black `#1D1D1B`, dark `#191E27`
- Gradient: `linear-gradient(205deg|225deg, #BDD346 1%, #1E3A5F 100%)`
- Fonts (self-hosted, from source): CY Grotesk Grand (display, mostly outline via `-webkit-text-stroke`), Open Sauce One (body), PP Telegraf (lead)

## Sections (desktop 1440)
1. Header 136px + off-canvas menu (right panel 40%, `#191E27`)
2. Hero: Smart Slider showcase (7 slides, fade, dots, next arrow) + outlined H1/H2 + circle CTA
3. Nuestros beneficios: 3×2 icons with glow background
4. Distribución a todas las islas: stats + Canary Islands map
5. Marcas líderes: two swiper marquees (opposite directions, ~3.5s per logo, linear)
6. Proceso de compra: staggered steps 01–03
7. Catálogo: 4-col product cards (21 visible, "Cargar más" reveals the rest); mobile = one-card carousel
8. Footer

## Interactions reproduced
Off-canvas menu (Esc/overlay/close), slider autoplay/dots/next, CTA hover (circle expands), marquee, load more, mobile catalog arrows.

## Known gaps
- Only the homepage is cloned; other pages (Conócenos, Saentech PRO, Catálogo, Contacto, legal) link to the live site.
- "Cargar más" on the source fetches more products via AJAX; the clone ships the 40 products present in the initial HTML.
- Product cards have no links on the source, so none here either.

## /contacto (https://www.saentech.com/contacto/)
Local route: `src/app/contacto/page.tsx` → `ContactPage.tsx` + `ContactForm.tsx`.
Sections: map (Google Maps embed, dimmed) + contact data, "¿Quieres comprar nuestros productos?" 3 steps, contact form, footer.

### Form behaviour (changed on request)
- The source form posts to WordPress/Elementor and is protected by Google reCAPTCHA. The clone has **no reCAPTCHA**.
- On submit (email and privacy checkbox required, native validation), all fields are sent to WhatsApp:
  it opens `https://wa.me/34922616266?text=…` with a formatted message (number in `links.ts` → `WHATSAPP_NUMBER`).
- This is the only form on saentech.com (home, Conócenos, Saentech PRO, Catálogo and legal pages have none).

## Remaining pages (full-site clone)
| Source | Local route | Components |
| --- | --- | --- |
| /conocenos/ | `src/app/conocenos` | `AboutPage`, `RotatingHeadline` (robot screen "Más de / 15 años / de / experiencia" swirl), team grid with hover card (name, role, mail) |
| /saentech-pro/ | `src/app/saentech-pro` | `ProPage`, `ServiceInfo` (4 "Más información" popups), software download area, page menu above the footer (as on the source) |
| /catalogo/ | `src/app/catalogo` | `CatalogPage` (5-slide hero slider, 44 products with "Cargar más", 40-logo brand grid) |
| /politica-privacidad/, /politica-de-cookies/ | `src/app/politica-*` | `LegalPage` + text in `pagesData.ts` |

- Data for these pages lives in `src/components/sites/saentech/pagesData.ts`.
- Icons on Saentech PRO use a 5-glyph subset of the source's ElementsKit icon font (`fonts/ekiticons-subset.woff2`); the step numbers use Montserrat Alternates Black from the source.
- All internal links (menu, footer legal links, CTAs) now point to local routes. External ones (Bajo pedido, client access, social, software downloads) keep their real destinations.

## Optimisation and contrast pass (deviations from the source, on request)
- **Contrast:** the brand gradients ended in `#BDD346`, where white text dropped to ~1.6:1. Every gradient that carries text now ends in `--st-lime-deep: #5e7f12` (white ≥ 4.5:1 across the whole gradient). The footer text is now white with lime icons/hover. The PRO page menu grey, the "Cargar más"/"Más información" pills and the contact "Enviar" button were also fixed. Lime (`#BDD346`) is kept for accents on dark backgrounds.
- **Accessibility:** `<main>` landmark, visible keyboard focus, 24px hit area on slider dots, focusable mobile catalog carousel, slider pauses on hover/focus. axe-core: 0 violations on all 7 pages (desktop and mobile); Lighthouse accessibility 100.
- **Images:** all photos/logos converted to WebP and resized to 2× their displayed size (9.9 MB → 2.2 MB). The hero sliders only download the visible and next banner, and each banner is published at 520/720/1040px (`name-520.webp`, `name-720.webp`, `name.webp`) so the browser picks the size the screen needs via `srcset`; the first banner is preloaded with the same candidates.
- **Fonts:** TTF → WOFF2 subset to Latin, unused faces removed (CY Grotesk Medium, Open Sauce Light, Telegraf Ultralight) and secondary fonts no longer preloaded (788 KB → 146 KB). The template's unused Geist fonts were removed.
- Result (Lighthouse mobile, local static build): home page weight 5.4 MB → 1.1 MB; LCP ~11 s → ~5 s.
- **Second pass:** Contact map loads Google Maps only when the visitor clicks "Ver mapa" (facade with address and "Abrir en Google Maps"); Saentech PRO backgrounds have 960px versions for phones; the robot and team photos use `srcset` (`ResponsiveImg`); `LocalBusiness` JSON-LD on Inicio and Contacto; branded 404 page.
