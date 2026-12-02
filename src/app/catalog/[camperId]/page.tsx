import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import axios from "axios";
import CamperGallery from "@/components/CamperGallery/CamperGallery";
import CamperInfo from "@/components/CamperInfo/CamperInfo";
import Reviews from "@/components/Reviews/Reviews";
import { fetchCamperById, fetchCamperReviews } from "@/lib/api";
import BookingForm from "@/components/BookingForm/BookingForm";
import css from "./page.module.css";

type Props = { params: Promise<{ camperId: string }> };

const getCamper = cache(async (id: string) => {
  try {
    return await fetchCamperById(id);
  } catch (error) {
    if (
      axios.isAxiosError(error) &&
      [400, 404].includes(error.response?.status ?? 0)
    ) {
      notFound();
    }
    throw error;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { camperId } = await params;
  const camper = await getCamper(camperId);
  return {
    title: `${camper.name} | TravelTrucks`,
    description: camper.description.slice(0, 150),
  };
}

export default async function CamperPage({ params }: Props) {
  const { camperId } = await params;
  const [camper, reviews] = await Promise.all([
    getCamper(camperId),
    fetchCamperReviews(camperId),
  ]);

  return (
    <div className={css.page}>
      <section className={css.top}>
        <CamperGallery images={camper.gallery} name={camper.name} />
        <CamperInfo camper={camper} />
      </section>
      <section className={css.bottom}>
        <Reviews reviews={reviews} />
        <BookingForm camperId={camperId} />
      </section>
    </div>
  );
}
