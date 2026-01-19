import SectionHeader from "./SectionHeader";

type WhyUsProps = {
  title: string;
  reasons: string[];
};

export default function WhyUs({ title, reasons }: WhyUsProps) {
  return (
    <section className="section section--sand">
      <div className="container">
        <SectionHeader title={title} align="left" />
        <div className="reason-grid">
          {reasons.map((reason) => (
            <div className="reason-card" key={reason}>
              <span className="reason-card__icon" aria-hidden="true" />
              <p>{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
