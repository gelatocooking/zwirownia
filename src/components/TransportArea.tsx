import SectionHeader from "./SectionHeader";

type TransportAreaProps = {
  title: string;
  lead: string;
  areas: string[];
  note: string;
  cta: { label: string; href: string };
};

export default function TransportArea({
  title,
  lead,
  areas,
  note,
  cta,
}: TransportAreaProps) {
  return (
    <section className="section section--dark">
      <div className="container">
        <SectionHeader title={title} lead={lead} align="center" />
        <div className="area-grid">
          {areas.map((area) => (
            <div className="area-card" key={area}>
              <span className="area-card__icon" aria-hidden="true" />
              <p>{area}</p>
            </div>
          ))}
        </div>
        <div className="note note--light">
          <p>{note}</p>
          <a className="button button--ghost" href={cta.href}>
            {cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
