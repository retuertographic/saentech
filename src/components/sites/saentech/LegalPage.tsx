import { Header } from "./Header";
import { SiteShell } from "./SiteShell";

type Block = { kind: "heading" | "body"; html: string };

/** Legal text pages (privacy / cookies). Body HTML is static text copied from the source site. */
export function LegalPage({ title, blocks, size }: { title: string; blocks: Block[]; size: "sm" | "lg" }) {
  return (
    <SiteShell>
      <div className="st-top st-top--inner st-top--legal">
        <Header />
        <section className={`st-legal st-legal--${size}`}>
          <h1 className="st-legal__title">{title}</h1>
          {blocks.map((b, i) =>
            b.kind === "heading" ? (
              <p key={i} className="st-legal__heading">
                {b.html}
              </p>
            ) : (
              <div key={i} className="st-legal__body" dangerouslySetInnerHTML={{ __html: b.html }} />
            ),
          )}
        </section>
      </div>
    </SiteShell>
  );
}
