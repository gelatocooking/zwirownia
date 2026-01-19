import SectionHeader from "./SectionHeader";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqProps = {
  title: string;
  items: FaqItem[];
};

export default function Faq({ title, items }: FaqProps) {
  return (
    <section className="section section--sand">
      <div className="container">
        <SectionHeader title={title} align="center" />
        <div className="faq">
          {items.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
