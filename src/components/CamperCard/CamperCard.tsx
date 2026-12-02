import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon/Icon";
import { ENGINES, FORMS, TRANSMISSIONS, getLabel } from "@/lib/constants";
import type { Camper } from "@/types/camper";
import css from "./CamperCard.module.css";

type Props = {
  camper: Camper;
  priority?: boolean;
};

export default function CamperCard({ camper, priority = false }: Props) {
  return (
    <li className={css.card}>
      <Image
        className={css.image}
        src={camper.coverImage}
        alt={camper.name}
        width={219}
        height={240}
        priority={priority}
      />
      <div className={css.info}>
        <div className={css.top}>
          <h2 className={css.name}>{camper.name}</h2>
          <p className={css.price}>€{camper.price}</p>
        </div>
        <div className={css.meta}>
          <span className={css.rating}>
            <Icon name="rating" width={16} height={16} className={css.star} />
            {camper.rating}({camper.totalReviews} Reviews)
          </span>
          <span className={css.location}>
            <Icon name="map" width={16} height={16} />
            {camper.location}
          </span>
        </div>
        <p className={css.description}>{camper.description}</p>
        <ul className={css.badges}>
          <li>
            <Icon name="petrol" />
            {getLabel(ENGINES, camper.engine)}
          </li>
          <li>
            <Icon name="automatic" />
            {getLabel(TRANSMISSIONS, camper.transmission)}
          </li>
          <li>
            <Icon name="alcove" />
            {getLabel(FORMS, camper.form)}
          </li>
        </ul>
        <Link
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className={css.button}
        >
          Show more
        </Link>
      </div>
    </li>
  );
}
