const projects = [
  {
    title: "Cash Register App",
    description: "Calculates change based on price, payment, and cash-in-drawer.",
    tags: ["JavaScript", "Logic"],
    link: "#",
  },
  {
    title: "US Phone Validator",
    description: "Form-based validator with clear UX and error handling.",
    tags: ["JavaScript", "Forms"],
    link: "#",
  },
  {
    title: "Dancehall Siren Generator",
    description: "Web Audio API siren tool inspired by sound system culture.",
    tags: ["Web Audio API", "Creative Coding"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="stack">
      <h1>Projects</h1>
      <div className="grid">
        {projects.map((p) => (
          <article key={p.title} className="card">
            <h2 className="card__title">{p.title}</h2>
            <p>{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <a className="card__link" href={p.link}>View</a>
          </article>
        ))}
      </div>
    </section>
  );
}
