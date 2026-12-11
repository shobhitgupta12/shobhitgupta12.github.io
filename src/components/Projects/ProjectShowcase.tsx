import { ExternalLink, ArrowRight } from 'lucide-react';
import { projects, type Project } from '../../data/projects';
import ProjectPreview from './ProjectPreview';

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#27272a] bg-[#0c0c0c] transition-colors duration-300 hover:border-[#3f3f46]">
    <div className="p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-sans text-lg font-semibold tracking-tight text-white sm:text-xl">
          {project.title}
        </h3>
        <span className="shrink-0 rounded-full border border-[#27272a] px-2 py-1 font-mono text-[9px] text-muted">
          {project.maturity}
        </span>
      </div>
      <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-muted">
        {project.subtitle}
      </p>
      <p className="mt-2 font-serif text-[12.5px] italic leading-relaxed text-dim line-clamp-2">
        {project.description}
      </p>
    </div>

    {/* Screenshot-style app preview */}
    <div className="px-5 sm:px-6">
      <a
        href={project.liveUrl ?? project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title}`}
        className="block aspect-[2/1] overflow-hidden rounded-lg border border-[#27272a] transition-transform duration-500 ease-out group-hover:scale-[1.015]"
      >
        <ProjectPreview project={project} />
      </a>
    </div>

    <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
      <div className="flex min-w-0 flex-wrap gap-1.5">
        {project.technologies.slice(0, 3).map(tech => (
          <span key={tech} className="rounded border border-[#27272a] px-2 py-1 font-mono text-[9px] text-muted">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 font-mono text-[10px]">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Live demo of ${project.title}`}
            className="inline-flex items-center gap-1 py-1 text-accent transition-colors hover:text-white"
          >
            [LIVE] <ExternalLink size={10} />
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Source code for ${project.title}`}
            className="inline-flex items-center gap-1 py-1 text-muted transition-colors hover:text-white"
          >
            [CODE] <ExternalLink size={10} />
          </a>
        )}
      </div>
    </div>
  </article>
);

const ProjectShowcase = () => (
  <section id="projects" className="section container border-t">
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
      <div>
        <h2 className="font-code text-tiny" style={{ color: 'var(--text-muted)' }}>PROJECT INTERFACES</h2>
        <p className="mt-2 max-w-xl font-serif text-small italic" style={{ color: 'var(--text-dim)' }}>
          Small working previews of the apps — what each one does, the stack behind it, and where to try it.
        </p>
      </div>
      <a
        href="https://github.com/shobhitgupta12"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub Profile — Shobhit Gupta"
        className="font-code text-tiny transition-colors hover:text-white"
        style={{ color: 'var(--text-dim)' }}
      >
        [VIEW ALL ON GITHUB ↗]
      </a>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>

    <div className="mt-10 flex justify-center md:mt-14">
      <a
        href="https://github.com/shobhitgupta12?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-code text-small transition-colors hover:text-white"
        style={{ color: 'var(--text-dim)' }}
      >
        View all projects <ArrowRight size={14} />
      </a>
    </div>
  </section>
);

export default ProjectShowcase;
