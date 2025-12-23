import ProjectCard from "../components/ProjectCard";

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
        {projects.map(project => (
          <ProjectCard
            key={project.title}
            {...project}
          />
        ))}
      </div>
    </section>
  );
}
