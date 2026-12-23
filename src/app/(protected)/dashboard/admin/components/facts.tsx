export default function Facts({
  items,
}: {
  items: Record<string, React.ReactNode>;
}) {
  return (
    <dl className="dash-details">
      {Object.entries(items).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value || value === 0 ? value : "—"}</dd>
        </div>
      ))}
    </dl>
  );
}
