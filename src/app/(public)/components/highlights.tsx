export default function Highlights({ items }: { items: string[] }) {
  return (
    <div className="strip">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
