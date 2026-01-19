import SectionHeader from "./SectionHeader";

type UsesGridProps = {
  title: string;
  items: string[];
  note: string;
  cta: { label: string; href: string };
};

export default function UsesGrid({ title, items, note, cta }: UsesGridProps) {
  return (
    <section className="section section--sand">
      <div className="container">
        <SectionHeader title={title} align="center" />
        <div className="icon-grid">
          {items.map((item) => (
            <div className="icon-card" key={item}>
              <span className="icon-card__badge" aria-hidden="true" />
              <p>{item}</p>
            </div>
          ))}
        </div>
        <div className="note">
          <p>{note}</p>
          <a className="button button--primary" href={cta.href}>
            {cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
