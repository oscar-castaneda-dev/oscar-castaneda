interface Project {
  name: string;
  url?: string;
}

// Dummy data: it will come from the backend
const projects: Project[] = [
  { name: "Project One" },
  { name: "Side Project" },
  { name: "Open Source Tool" },
  { name: "Web App" },
  { name: "Client Website" },
  { name: "Design Experiment" },
  { name: "Weekend Build" },
  { name: "Online Store" },
];

export function ProjectList() {
  return (
    <ul
      class="py-8 font-title text-5xl font-bold leading-[0.9] wrap-break-word uppercase sm:py-12 sm:text-7xl sm:leading-[0.9] lg:text-8xl lg:leading-[0.9]"
      role="list"
    >
      {projects.map((project) => (
        <li>
          {project.url ? (
            <a
              class="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-foreground"
              href={project.url}
            >
              {project.name}
            </a>
          ) : (
            project.name
          )}
        </li>
      ))}
    </ul>
  );
}
