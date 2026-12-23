import {
  CarFront,
  CircleCheck,
  Clock3,
  Layers,
  Lightbulb,
  Shirt,
  ShowerHead,
  ShoppingBag,
  Users,
} from "lucide-react";
import type { TurfProps } from "@/types/turfs";
import styles from "../details.module.css";

const icons: Record<string, typeof CircleCheck> = {
  Parking: CarFront,
  Floodlights: Lightbulb,
  Showers: ShowerHead,
  "Changing rooms": Shirt,
  "Equipment rental": ShoppingBag,
};

export default function VenueOverview({ turf }: TurfProps) {
  return (
    <div className={styles.info}>
      <div className={styles.facts}>
        <div>
          <Users />
          <span>Format</span>
          <b>{turf.players}-a-side</b>
        </div>
        <div>
          <Layers />
          <span>Surface</span>
          <b>{turf.surface}</b>
        </div>
        <div>
          <Clock3 />
          <span>Duration</span>
          <b>60 minutes</b>
        </div>
      </div>
      <h2>About the court</h2>
      <p className="text-slate-600 leading-relaxed">{turf.description}</p>
      <div className={styles.dimensions}>
        <div className={styles.pitch} aria-hidden="true">
          <i />
        </div>
        <dl>
          <div>
            <dt>Length</dt>
            <dd>{turf.lengthM} m</dd>
          </div>
          <div>
            <dt>Width</dt>
            <dd>{turf.widthM} m</dd>
          </div>
          <div>
            <dt>Playing area</dt>
            <dd>{(turf.widthM * turf.lengthM).toLocaleString("en-US")} m²</dd>
          </div>
        </dl>
      </div>
      <h2>Amenities</h2>
      <ul className="flex flex-wrap gap-x-7 gap-y-4">
        {turf.amenities.map((item) => {
          const Icon = icons[item] ?? CircleCheck;
          return (
            <li className="flex items-center gap-2" key={item}>
              <Icon size={19} className="text-olive" />
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
