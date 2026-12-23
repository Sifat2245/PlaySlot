import Image from "next/image";

export type Coach = {
  id: string;
  name: string;
  specialty: string;
  image: string;
};
export default function Coaches({ coaches }: { coaches: Coach[] }) {
  return (
    <section id="coaches" className="wrap block-space">
      <small>Coaching · Demo profiles</small>
      <h2>
        Train with <span>the best</span>
      </h2>
      <div className="cards coaches">
        {coaches.map(({ id, name, specialty, image }) => (
          <article key={id}>
            <Image src={image} width={300} height={300} alt="" />
            <h3>{name}</h3>
            <p>{specialty}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
