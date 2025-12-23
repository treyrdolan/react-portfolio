import Button from "../components/Button";

export default function Home() {
  return (
    <section className="stack">
      <h1>Web Developer</h1>
      <p className="lead">Building modern web applications with React.</p>

      <Button>View Projects</Button>
      <Button variant="ghost">Contact</Button>
    </section>
  );
}
