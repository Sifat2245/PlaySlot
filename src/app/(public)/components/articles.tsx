import Image from "next/image";

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  image: string;
};
export default function Articles({ articles }: { articles: Article[] }) {
  return (
    <section className="wrap block-space" id="blog">
      <small>Latest articles</small>
      <h2>
        Articles &amp; <span>blogs</span>
      </h2>
      {articles.map(({ id, title, excerpt, image }) => (
        <article className="post" key={id}>
          <h3>{title}</h3>
          <Image src={image} alt="" width={400} height={180} />
          <p>{excerpt}</p>
        </article>
      ))}
    </section>
  );
}
