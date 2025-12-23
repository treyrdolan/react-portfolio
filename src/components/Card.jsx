export default function Card({ title, children }) {
  return (
    <article className="card">
      {title && <h2 className="card__title">{title}</h2>}
      {children}
    </article>
  );
}
