"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { GalleryImage } from "@/types/camper";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/thumbs";
import css from "./CamperGallery.module.css";

type Props = { images: GalleryImage[]; name: string };

export default function CamperGallery({ images, name }: Props) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const sorted = [...images].sort((a, b) => a.order - b.order);

  return (
    <div className={css.gallery}>
      <Swiper
        className={css.main}
        modules={[FreeMode, Thumbs]}
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
      >
        {sorted.map((img, i) => (
          <SwiperSlide key={img.id}>
            <Image
              className={css.mainImage}
              src={img.original}
              alt={`${name}, photo ${i + 1}`}
              width={638}
              height={505}
              priority={i === 0}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        className={css.thumbs}
        modules={[FreeMode, Thumbs]}
        onSwiper={setThumbsSwiper}
        breakpoints={{
          0: { spaceBetween: 8 },
          601: { spaceBetween: 20 },
        }}
        slidesPerView={4}
        freeMode
        watchSlidesProgress
      >
        {sorted.map((img, i) => (
          <SwiperSlide key={img.id} className={css.thumbSlide}>
            <Image
              className={css.thumbImage}
              src={img.thumb}
              alt={`${name}, thumbnail ${i + 1}`}
              width={146}
              height={146}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
