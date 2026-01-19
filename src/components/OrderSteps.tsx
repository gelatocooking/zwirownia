import SectionHeader from "./SectionHeader";

type Step = {
  title: string;
  description: string;
};

type OrderStepsProps = {
  title: string;
  steps: Step[];
  details: string[];
};

export default function OrderSteps({ title, steps, details }: OrderStepsProps) {
  return (
    <section className="section section--light">
      <div className="container">
        <SectionHeader title={title} align="center" />
        <div className="steps">
          {steps.map((step, index) => (
            <div className="step-card" key={step.title}>
              <div className="step-card__index">{index + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
        <div className="details">
          {details.map((detail) => (
            <div className="detail-item" key={detail}>
              <span className="detail-dot" aria-hidden="true" />
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
