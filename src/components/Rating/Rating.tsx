import { FaStar } from "react-icons/fa";
import css from "./Rating.module.css";

export default function Rating({ value }: { value: number }) {
  const rounded = Math.round(value);

  return (
    <div className={css.rating} role="img" aria-label={`${rounded} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <FaStar key={i} className={i < rounded ? css.filled : css.empty} />
      ))}
    </div>
  );
}
