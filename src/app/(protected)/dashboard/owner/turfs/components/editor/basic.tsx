import { sports, surfaces } from "@/lib/owner/options";
import type { VenueInput } from "@/types/owner";

export default function Basic({ turf: t }: { turf: VenueInput }) {
  return (
    <section className="dash-box owner-panel">
      <h2>Basic information</h2>
      <div className="dash-form owner-fields">
        <label>
          Turf name
          <input
            required
            name="name"
            defaultValue={t.name}
            maxLength={70}
            placeholder="e.g. Green Arena"
          />
        </label>
        <label>
          Sports category
          <select name="sport" defaultValue={t.sport}>
            {sports.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="span-full">
          Turf description
          <textarea
            required
            rows={3}
            name="description"
            defaultValue={t.description}
            maxLength={2000}
            placeholder="Tell players about the court and equipment."
          />
        </label>
        <label>
          Venue type
          <select name="kind" defaultValue={t.kind}>
            <option>Outdoor</option>
            <option>Indoor</option>
          </select>
        </label>
        <label>
          Surface type
          <select name="surface" defaultValue={t.surface}>
            {surfaces.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Length (m)
          <input
            name="lengthM"
            type="number"
            step="0.1"
            min="0.1"
            max="500"
            required
            defaultValue={t.lengthM}
          />
        </label>
        <label>
          Width (m)
          <input
            name="widthM"
            type="number"
            step="0.1"
            min="0.1"
            max="500"
            required
            defaultValue={t.widthM}
          />
        </label>
        <label>
          Player capacity
          <input
            name="players"
            type="number"
            min="1"
            max="100"
            required
            defaultValue={t.players}
          />
        </label>
      </div>
    </section>
  );
}
