export default function Highlights() {
  return (
    <div className="strip">
      {[
        "Book turfs online",
        "Certified coaches",
        "City tournaments",
        "Match scores",
        "5 aside • 7 aside • 11 aside",
        "Training sessions",
      ].map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
