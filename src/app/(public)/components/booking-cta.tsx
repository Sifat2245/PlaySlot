import Action from "./action";

export default function BookingCta() {
  return (
    <section className="wrap ready">
      <h2>Ready to play?</h2>
      <Action light href="/turfs">
        Book a turf
      </Action>
    </section>
  );
}
