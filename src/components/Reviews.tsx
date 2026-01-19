import SectionHeader from "./SectionHeader";

type Review = {
  name: string;
  text: string;
};

type ReviewsProps = {
  title: string;
  lead: string;
  reviews: Review[];
};

export default function Reviews({ title, lead, reviews }: ReviewsProps) {
  return (
    <section className="section section--light">
      <div className="container">
        <SectionHeader title={title} lead={lead} align="center" />
        <div className="reviews-highlight">
          <div className="reviews-score">
            <span className="reviews-score__value">4.9</span>
            <span className="reviews-score__label">na podstawie opinii</span>
          </div>
          <div className="reviews-stars" aria-hidden="true">
            ★★★★★
          </div>
          <span className="reviews-source">Google</span>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <div className="review-card" key={review.name}>
              <div className="review-card__header">
                <span className="review-card__avatar" aria-hidden="true" />
                <div>
                  <p className="review-card__name">{review.name}</p>
                  <p className="review-card__stars">★★★★★</p>
                </div>
              </div>
              <p className="review-card__text">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
