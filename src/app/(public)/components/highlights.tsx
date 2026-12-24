export default function Highlights({ items }: { items: string[] }) {
  const highlights = items.map((item) => <span key={item}>{item}</span>);

  return (
    <div className="strip">
      <div className="strip-group">{highlights}</div>
      <div className="strip-group" aria-hidden="true">
        {highlights}
      </div>
    </div>
  );
}
