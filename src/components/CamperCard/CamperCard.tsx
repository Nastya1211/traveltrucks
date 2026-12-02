import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { FiMap } from "react-icons/fi";
import { BsFuelPump, BsCarFront } from "react-icons/bs";
import { LuNetwork } from "react-icons/lu";
import { ENGINES, FORMS, TRANSMISSIONS, getLabel } from "@/lib/constants";
import type { Camper } from "@/types/camper";
import css from "./CamperCard.module.css";

export default function CamperCard({ camper }: { camper: Camper }) {
  return (
    <li className={css.card}>
      <Image
        className={css.image}
        src={camper.coverImage}
        alt={camper.name}
        width={219}
        height={240}
      />
      <div className={css.info}>
        <div className={css.top}>
          <h2 className={css.name}>{camper.name}</h2>
          <p className={css.price}>€{camper.price}</p>
        </div>
        <div className={css.meta}>
          <span className={css.rating}>
            <FaStar className={css.star} />
            {camper.rating}({camper.totalReviews} Reviews)
          </span>
          <span className={css.location}>
            <FiMap />
            {camper.location}
          </span>
        </div>
        <p className={css.description}>{camper.description}</p>
        <ul className={css.badges}>
          <li>
            <BsFuelPump />
            {getLabel(ENGINES, camper.engine)}
          </li>
          <li>
            <LuNetwork />
            {getLabel(TRANSMISSIONS, camper.transmission)}
          </li>
          <li>
            <BsCarFront />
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
