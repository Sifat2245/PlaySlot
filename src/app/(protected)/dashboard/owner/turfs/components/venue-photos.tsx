import { useState } from "react";
import Image from "next/image";
import type { Venue } from "@/types/owner";

export default function VenuePhotos({ turf }: { turf: Venue }) {
  const [current, select] = useState(0);

  return (
    <div className="detail-photos">
      <Image
        unoptimized
        width={700}
        height={240}
        src={turf.photos[current]}
        alt={turf.name + " photo " + (current + 1)}
      />
      {turf.photos.length > 1 && (
        <div>
          {turf.photos.map((src, i) => (
            <button
              key={i}
              aria-label={"Show photo " + (i + 1)}
              aria-pressed={current === i}
              onClick={() => select(i)}
            >
              <Image unoptimized src={src} width={68} height={48} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
