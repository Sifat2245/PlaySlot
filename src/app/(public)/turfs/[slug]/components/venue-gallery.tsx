"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, Star } from "lucide-react";
import { useState } from "react";
import type { TurfProps } from "@/types/turfs";
import styles from "../details.module.css";

export default function VenueGallery({ turf }: TurfProps) {
  const photos = [turf.image, ...turf.gallery];
  const [index, select] = useState(0);

  function step(by: number) {
    select((current) => (current + by + photos.length) % photos.length);
  }

  return (
    <section className={styles.gallery} aria-label="Court photos">
      <div className={styles.venue}>
        <Image
          unoptimized
          src={photos[index]}
          alt={`${turf.name}, photo ${index + 1} of ${photos.length}`}
          fill
          preload={index === 0}
          sizes="(max-width: 940px) 92vw, 60vw"
          className="object-cover"
        />
        <span className={styles.rating}>
          <Star size={17} fill="#ffba22" color="#ffba22" />
          {turf.rating ? turf.rating.toFixed(1) : "New"}
        </span>
        {photos.length > 1 && (
          <div className={styles.arrows}>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => step(-1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => step(1)}
            >
              <ChevronRight />
            </button>
          </div>
        )}
        <div className={styles.caption}>
          <p className="flex items-center gap-2">
            <MapPin className="text-lime-brand" size={19} />
            {turf.area}, {turf.city ?? "Dhaka"}
          </p>
          <h1>{turf.name}</h1>
        </div>
      </div>
      <div className={styles.thumbs}>
        {photos.map((src, i) => (
          <button
            type="button"
            key={src}
            aria-pressed={i === index}
            aria-label={`Show photo ${i + 1}`}
            onClick={() => select(i)}
          >
            <Image
              unoptimized
              src={src}
              alt=""
              fill
              sizes="(max-width: 940px) 22vw, 190px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
