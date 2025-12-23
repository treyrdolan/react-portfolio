import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="stack">
      <h1>Web Developer</h1>
      <p className="lead">
        I build clean, modern web experiences with React, JavaScript, and WordPress.
      </p>

      <div className="buttons">
        <Link className="btn" to="/projects">View Projects</Link>
        <Link className="btn btn--ghost" to="/contact">Contact</Link>
      </div>
    </section>
  );
}
