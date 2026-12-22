import Link from "next/link";
import Photo from "./Photo";

type Props = {
  image?: { src: string } | null;
  title: string;
  text: string;
  tags?: string[];
  topics?: string[];
  href?: string;
  hrefLabel?: string;
};

export default function ItemCard({ image, title, text, tags, topics, href, hrefLabel = "View details" }: Props) {
  return (
    <article className="card">
      {image && (
        <span className="card-media" aria-hidden="true">
          <Photo src={image.src} alt="" />
        </span>
      )}
      {tags && tags.length > 0 && (
        <div className="card-top">
          {tags.map((t) => <span key={t} className="duration">{t}</span>)}
        </div>
      )}
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
      <p>{text}</p>
      {topics && topics.length > 0 && <ul className="ticks ticks-small">{topics.map((t) => <li key={t}>{t}</li>)}</ul>}
      {href && (
        <div className="card-actions">
          <Link href={href}>{hrefLabel}<span className="sr-only"> for {title}</span></Link>
        </div>
      )}
    </article>
  );
}
