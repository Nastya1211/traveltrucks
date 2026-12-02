import type { Metadata } from "next";
import CatalogContent from "@/components/CatalogContent/CatalogContent";

export const metadata: Metadata = {
  title: "Catalog | TravelTrucks",
  description:
    "Browse campers, filter by location, form, engine and transmission.",
};

export default function CatalogPage() {
  return <CatalogContent />;
}
