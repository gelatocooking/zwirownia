import SectionHeader from "./SectionHeader";

type ProductTile = {
  title: string;
  description: string;
};

type ProductTilesProps = {
  title: string;
  lead: string;
  products: ProductTile[];
  linkLabel?: string;
  linkHref?: string;
};

export default function ProductTiles({
  title,
  lead,
  products,
  linkLabel,
  linkHref,
}: ProductTilesProps) {
  return (
    <section className="section section--light">
      <div className="container">
        <SectionHeader title={title} lead={lead} align="center" />
        <div className="tiles">
          {products.map((product) => (
            <article className="tile" key={product.title}>
              <div className="tile__image" aria-hidden="true" />
              <div className="tile__content">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </div>
            </article>
          ))}
        </div>
        {linkLabel && linkHref ? (
          <div className="section-link">
            <a className="link link--arrow" href={linkHref}>
              {linkLabel}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
