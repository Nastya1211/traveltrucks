import Icon from "@/components/Icon/Icon";
import { ENGINES, FORMS, TRANSMISSIONS, getLabel } from "@/lib/constants";
import type { CamperDetails } from "@/types/camper";
import css from "./CamperInfo.module.css";

const AMENITIES: Record<string, string> = {
  ac: "AC",
  bathroom: "Bathroom",
  kitchen: "Kitchen",
  tv: "TV",
  radio: "Radio",
  refrigerator: "Refrigerator",
  microwave: "Microwave",
  gas: "Gas",
  water: "Water",
};

const spaced = (value: string) => value.replace(/^([\d.]+)\s*/, "$1 ");

export default function CamperInfo({ camper }: { camper: CamperDetails }) {
  const badges = [
    getLabel(TRANSMISSIONS, camper.transmission),
    getLabel(ENGINES, camper.engine),
    getLabel(FORMS, camper.form),
    ...camper.amenities.map((a) => AMENITIES[a] ?? a),
  ];

  const specs = [
    ["Form", getLabel(FORMS, camper.form)],
    ["Length", spaced(camper.length)],
    ["Width", spaced(camper.width)],
    ["Height", spaced(camper.height)],
    ["Tank", spaced(camper.tank)],
    ["Consumption", spaced(camper.consumption)],
  ];

  return (
    <div className={css.info}>
      <section className={css.card}>
        <h1 className={css.name}>{camper.name}</h1>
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
        <p className={css.price}>€{camper.price}</p>
        <p className={css.description}>{camper.description}</p>
      </section>

      <section className={css.card}>
        <h2 className={css.subtitle}>Vehicle details</h2>
        <ul className={css.badges}>
          {badges.map((badge) => (
            <li key={badge}>{badge}</li>
          ))}
        </ul>
        <dl className={css.table}>
          {specs.map(([label, value]) => (
            <div key={label} className={css.row}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
