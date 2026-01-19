type HeroHighlight = {
  title: string;
};

type HeroProps = {
  title: string;
  lead: string;
  highlights: HeroHighlight[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  microcopy: string;
};

export default function PageHero({
  title,
  lead,
  highlights,
  primaryCta,
  secondaryCta,
  microcopy,
}: HeroProps) {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow">Dostawa kruszyw | okolice Pleszewa</p>
          <h1 className="hero__title">{title}</h1>
          <p className="hero__lead">{lead}</p>
          <div className="hero__highlights">
            {highlights.map((item) => (
              <div className="hero__highlight" key={item.title}>
                <span className="hero__dot" aria-hidden="true" />
                <span>{item.title}</span>
              </div>
            ))}
          </div>
          <div className="hero__actions">
            <a className="button button--primary" href={primaryCta.href}>
              {primaryCta.label}
            </a>
            <a className="button button--ghost" href={secondaryCta.href}>
              {secondaryCta.label}
            </a>
          </div>
          <p className="hero__microcopy">{microcopy}</p>
        </div>
        <div className="hero__panel" aria-hidden="true">
          <div className="hero__panel-shape" />
          <div className="hero__panel-card">
            <p className="hero__panel-title">Szybka wycena</p>
            <p className="hero__panel-text">
              Podaj materiał, ilość i miejsce dostawy. Wracamy z terminem.
            </p>
            <div className="hero__panel-tags">
              <span>Transport do 30 km</span>
              <span>Odbiór własny</span>
              <span>Prace budowlane i ogrodowe</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
