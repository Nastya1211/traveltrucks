"use client";

import { useState } from "react";
import Image from "next/image";
import CamperCard from "@/components/CamperCard/CamperCard";
import Filters from "@/components/Filters/Filters";
import Icon from "@/components/Icon/Icon";
import Loader from "@/components/Loader/Loader";
import { useCampers } from "@/hooks/useCampers";
import type { CampersFilters } from "@/types/camper";
import css from "./CatalogContent.module.css";

export default function CatalogContent() {
  const [filters, setFilters] = useState<CampersFilters>({});
  const [formKey, setFormKey] = useState(0);

  const {
    data,
    isLoading,
    isError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useCampers(filters);

  const campers = data?.pages.flatMap((page) => page.campers) ?? [];

  const handleReset = () => {
    setFilters({});
    setFormKey((key) => key + 1);
  };

  return (
    <section className={css.section}>
      <Filters key={formKey} onSearch={setFilters} onReset={handleReset} />

      <div className={css.content}>
        {isError && <p>Something went wrong. Please try again.</p>}

        {!isLoading && !isError && campers.length === 0 && (
          <div className={css.empty}>
            <Image
              src="/svg/no-campers.svg"
              alt=""
              width={488}
              height={463}
              className={css.emptyImage}
            />
            <h2 className={css.emptyTitle}>No campers found</h2>
            <p className={css.emptyText}>
              We couldn&apos;t find any campers that match your filters. Try
              adjusting your search or clearing some filters.
            </p>
            <div className={css.emptyActions}>
              <button
                type="button"
                className={css.outline}
                onClick={handleReset}
              >
                <Icon name="close" width={12} height={12} /> Clear filters
              </button>
              <button
                type="button"
                className={css.primary}
                onClick={handleReset}
              >
                View all campers
              </button>
            </div>
          </div>
        )}

        {campers.length > 0 && (
          <ul className={css.list}>
            {campers.map((camper, index) => (
              <CamperCard
                key={camper.id}
                camper={camper}
                priority={index < 4}
              />
            ))}
          </ul>
        )}

        {hasNextPage && (
          <button
            type="button"
            className={css.loadMore}
            onClick={() => fetchNextPage()}
          >
            Load more
          </button>
        )}
      </div>

      {(isLoading || isFetchingNextPage) && <Loader />}
    </section>
  );
}
