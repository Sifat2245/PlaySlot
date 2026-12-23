import Image from "next/image";

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
};
export default function Services({ services }: { services: Service[] }) {
  return (
    <section id="services" className="dark-band offers">
      <div className="wrap block-space">
        <small>What we offer</small>
        <h2>
          Built for the <span>beautiful</span> game
        </h2>
        <div className="cards">
          {services.map(({ id, title, description, icon }) => (
            <article key={id}>
              <Image src={icon} width={40} height={40} alt="" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
