import { projects, type Project } from "../../constants/content";

interface CardProps {
  project: Project;
}

function ProjectCard({ project }: CardProps) {
  return (
    <div className="project-card grid grid-cols-2 gap-14 items-center max-md:grid-cols-1 max-md:gap-7">
      <div 
      className="project-image py-4 px-4 rounded-3xl w-full flex items-center justify-center"
        style={{ 
          background: project.gradient 
        }} 
      >
        <img src={project.image} className="max-h-[450px] min-h-[320px] object-contain rounded-3xl"/>
      </div>
      <div className="project-info flex flex-col gap-3">
        <span className="inline-flex w-[30px] h-[30px] rounded-full border border-white/10 items-center justify-center text-[13px] text-white/55">{project.number}</span>
        <h3 className="text-[clamp(20px,2.5vw,26px)] font-bold text-white">{project.name}</h3>
        <p className="text-sm text-white/55 leading-[1.75]">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-1.5">
          {project.tech.map((t) => (
            <span key={t} className="inline-flex items-center px-3 py-1 rounded-full border border-white/10 text-[12px] text-white/55 bg-white/[0.04]">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="max-w-[1140px] mx-auto px-12 py-20 max-md:px-6 max-md:py-[60px]">
        <h2 className="text-[clamp(22px,3.5vw,32px)] font-bold text-white mb-10">
          Some featured projects <span className="text-[#a78bfa] text-[0.75em] align-middle">✦</span>
        </h2>
        <div className="flex flex-col gap-16">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
