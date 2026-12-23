import Action from "./action";

export default function FeatureBanner() {
  return (
    <section className="feature">
      <div className="wrap">
        <h2>
          One <span>team.</span>
          <br />
          One pitch.
        </h2>
        <Action light href="/turfs">
          Find a turf
        </Action>
      </div>
    </section>
  );
}
