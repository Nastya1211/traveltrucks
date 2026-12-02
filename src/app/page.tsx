import type { Metadata } from "next";
import Link from "next/link";
import css from "./page.module.css";

export const metadata: Metadata = {
  title: "TravelTrucks | Campers of your dreams",
  description: "You can find everything you want in our catalog.",
};

export default function Home() {
  return (
    <section className={css.hero}>
      <div className={css.content}>
        <h1 className={css.title}>Campers of your dreams</h1>
        <p className={css.text}>
          You can find everything you want in our catalog
        </p>
        <Link href="/catalog" className={css.button}>
          View Now
        </Link>
      </div>
    </section>
  );
}
