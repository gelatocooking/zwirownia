import SectionHeader from "./SectionHeader";

type OrderFormProps = {
  title: string;
  description: string;
  locationHelper: string;
  quantityHelper: string;
  ctaLabel: string;
  trustLine: string;
};

export default function OrderForm({
  title,
  description,
  locationHelper,
  quantityHelper,
  ctaLabel,
  trustLine,
}: OrderFormProps) {
  return (
    <section className="section section--dark" id="zamowienie">
      <div className="container form-layout">
        <div className="form-copy">
          <SectionHeader title={title} lead={description} align="left" />
          <div className="form-badges">
            <span>Odpowiedź w 24h</span>
            <span>Wycena bez zobowiązań</span>
            <span>Transport lokalny</span>
          </div>
        </div>
        <form className="order-form">
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="name">Imię i nazwisko</label>
              <input id="name" name="name" placeholder="Jan Kowalski" required />
            </div>
            <div className="form-field">
              <label htmlFor="phone">Telefon</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                placeholder="np. 600 000 000"
                required
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="email">Email (opcjonalnie)</label>
            <input id="email" name="email" type="email" placeholder="jan@firma.pl" />
          </div>
          <div className="form-field">
            <label htmlFor="material">Co chcesz zamówić?</label>
            <input
              id="material"
              name="material"
              placeholder="np. suchy beton pod kostkę"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="location">Miejscowość dostawy</label>
            <input
              id="location"
              name="location"
              placeholder="np. Pleszew, ul. Ogrodowa"
              required
            />
            <span className="form-helper">{locationHelper}</span>
          </div>
          <div className="form-field">
            <label htmlFor="quantity">Ilość</label>
            <input
              id="quantity"
              name="quantity"
              placeholder="np. około 10t lub 6 m³"
              required
            />
            <span className="form-helper">{quantityHelper}</span>
          </div>
          <div className="form-field">
            <label htmlFor="message">Dodatkowe informacje</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Napisz, do czego potrzebujesz materiału."
            />
          </div>
          <button className="button button--primary" type="submit">
            {ctaLabel}
          </button>
          <p className="form-trust">{trustLine}</p>
        </form>
      </div>
    </section>
  );
}
