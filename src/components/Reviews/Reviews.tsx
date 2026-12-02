import Rating from "@/components/Rating/Rating";
import type { Review } from "@/types/camper";
import css from "./Reviews.module.css";

export default function Reviews({ reviews }: { reviews: Review[] }) {
  return (
    <div className={css.reviews}>
      <h2 className={css.title}>Reviews</h2>
      {reviews.length === 0 ? (
        <p className={css.empty}>No reviews yet.</p>
      ) : (
        <ul className={css.list}>
          {reviews.map((review) => (
            <li key={review.id} className={css.item}>
              <div className={css.header}>
                <span className={css.avatar}>
                  {review.reviewer_name.charAt(0).toUpperCase()}
                </span>
                <div>
                  <p className={css.name}>{review.reviewer_name}</p>
                  <Rating value={review.reviewer_rating} />
                </div>
              </div>
              <p className={css.comment}>{review.comment}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
