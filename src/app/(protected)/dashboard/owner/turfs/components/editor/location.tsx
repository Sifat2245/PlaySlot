import type { VenueInput } from "@/types/owner";
import { cities } from "@/lib/owner/options";

export default function Location({ turf: t }: { turf: VenueInput }) {
  return (
    <section className="dash-box owner-panel">
      <h2>Location & contact</h2>
      <div className="dash-form owner-fields">
        <label>
          City
          <select name="city" defaultValue={t.city}>
            {cities.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Area
          <input
            required
            name="area"
            defaultValue={t.area}
            placeholder="Mirpur"
            maxLength={150}
          />
        </label>
        <label className="span-full">
          Full address
          <textarea
            rows={2}
            name="address"
            required
            defaultValue={t.address}
            maxLength={350}
          />
        </label>
        <label>
          Google Maps URL (optional)
          <input
            name="map"
            type="url"
            defaultValue={t.map}
            placeholder="https://maps.app.goo.gl/…"
          />
        </label>
        <label>
          Contact number
          <input name="phone" type="tel" required defaultValue={t.phone} />
        </label>
      </div>
    </section>
  );
}
