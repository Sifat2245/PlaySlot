import { facilities } from "@/lib/owner/options";

export default function Facilities({ items }: { items: string[] }) {
  return (
    <section className="dash-box owner-panel">
      <h2>Facilities</h2>
      <div className="sport-options">
        {facilities.map((s) => (
          <label key={s}>
            <input
              type="checkbox"
              name="amenities"
              defaultChecked={items.includes(s)}
              value={s}
            />
            {s}
          </label>
        ))}
      </div>
    </section>
  );
}
