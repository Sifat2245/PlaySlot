import OperatingHours from "../../../components/operating-hours";
import type { VenueInput } from "@/types/owner";

export default function Availability({
  turf: t,
  editing,
}: {
  turf: VenueInput;
  editing: boolean;
}) {
  return (
    <section className="dash-box owner-panel">
      <h2>Pricing & availability</h2>
      <p className="dash-help">
        All times are in Dhaka time.{" "}
        {editing
          ? "Changing hours or duration updates availability. Existing bookings keep their time and price."
          : "Slots roll forward each day. Players can book after admin approval."}
      </p>
      <div className="dash-form owner-fields">
        <label>
          Hourly price (৳)
          <input
            type="number"
            required
            min="1"
            max="1000000"
            name="price"
            defaultValue={t.price}
          />
        </label>
        <label>
          Booking window (days)
          <input
            type="number"
            required
            min="1"
            max="90"
            name="horizon"
            defaultValue={t.horizon}
          />
        </label>
        <OperatingHours turf={t} />
      </div>
    </section>
  );
}
