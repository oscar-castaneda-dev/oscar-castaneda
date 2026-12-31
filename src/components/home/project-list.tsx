import { asset } from "@/assets";

interface Project {
  name: string;
  category: string;
  image: string;
  url: string;
}

// Dummy data: it will come from the backend
const projects: Project[] = [
  {
    name: "Project One",
    category: "Machine Learning",
    image: "/static/img/placeholder.svg",
    url: "/fake-project",
  },
  {
    name: "Side Project",
    category: "RAG",
    image: "/static/img/placeholder.svg",
    url: "/fake-project",
  },
  {
    name: "Open Source Tool",
    category: "MCP Server",
    image: "/static/img/placeholder.svg",
    url: "/fake-project",
  },
  {
    name: "Web App",
    category: "AI Agents",
    image: "/static/img/placeholder.svg",
    url: "/fake-project",
  },
  {
    name: "Client Website",
    category: "Data Cleaning",
    image: "/static/img/placeholder.svg",
    url: "/fake-project",
  },
  {
    name: "Design Experiment",
    category: "Computer Vision",
    image: "/static/img/placeholder.svg",
    url: "/fake-project",
  },
  {
    name: "Weekend Build",
    category: "Fine-tuning",
    image: "/static/img/placeholder.svg",
    url: "/fake-project",
  },
  {
    name: "Online Store",
    category: "Recommendation Systems",
    image: "/static/img/placeholder.svg",
    url: "/fake-project",
  },
];

export function ProjectList() {
  return (
    <ul
      class="relative py-8 sm:py-12 lg:landscape:pr-104 2xl:landscape:pr-120 font-title font-bold uppercase wrap-break-word text-5xl/[0.9] sm:text-7xl/[0.9] 2xl:text-8xl/[0.9]"
      role="list"
    >
      {projects.map((project) => (
        <li class="group w-fit">
          <a
            class="underline-offset-4 decoration-[0.055em] hover:underline focus-visible:outline-2 focus-visible:outline-foreground"
            href={project.url}
          >
            {project.name}
          </a>
          {/* Zero width: the category never widens the hover area of the project */}
          <span class="hidden sm:inline-block w-0 indent-4 font-sans font-normal normal-case whitespace-nowrap text-base/none text-foreground/65 pointer-events-none">
            {project.category}
          </span>
          <img
            class="hidden lg:landscape:block absolute group-hover:z-10 top-1/2 right-0 -translate-y-1/2 w-96 2xl:w-md aspect-3/4 object-cover pointer-events-none invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-[opacity,visibility] duration-200"
            src={asset(project.image)}
            alt=""
            width="1200"
            height="1200"
            loading="lazy"
            fetchpriority="low"
          />
        </li>
      ))}
    </ul>
  );
}
