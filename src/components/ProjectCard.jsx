export default function ProjectCard({ title, description, tags, link }) {
  return (
    <article className="card">
      <h2 className="card__title">{title}</h2>

      <p>{description}</p>

      <div className="tags">
        {tags.map(tag => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      {link && (
        <a
          href={link}
          className="card__link"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project →
        </a>
      )}
    </article>
  );
}
