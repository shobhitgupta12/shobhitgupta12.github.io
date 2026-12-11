import { ExternalLink } from 'lucide-react';
import type { Project } from '../data/projects';
import ProjectPreview from './Projects/ProjectPreview';

type FeaturedProjectProps = {
  project: Project;
  className?: string;
};

/**
 * Small "interface" card for a featured project: an app-window preview,
 * the stack, and live/code links.
 */
const FeaturedProject = ({ project, className = '' }: FeaturedProjectProps) => {
  return (
    <div className={`border border-[#27272a] bg-[#0a0a0a] overflow-hidden ${className}`}>
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[#27272a] bg-[#0c0c0c]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#3f3f46]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#3f3f46]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#3f3f46]" />
        <span className="ml-2 font-mono text-[9px] tracking-wide text-dim truncate">{project.id}.app</span>
        <span
          className="ml-auto shrink-0 font-mono text-[9px]"
          style={{ color: 'var(--online-color)' }}
        >
          [{project.maturity}]
        </span>
      </div>

      <div className="p-5 md:p-6">
        <div className="font-mono text-[9px] tracking-widest text-dim mb-2">FEATURED BUILD</div>
        <h3 className="font-sans text-small font-bold text-white">{project.title}</h3>
        <p className="font-serif text-[13px] italic text-muted mt-1 leading-snug">{project.subtitle}</p>

        {/* Mini interface preview */}
        <div className="mt-4 aspect-[2/1] overflow-hidden rounded-md border border-[#27272a]">
          <ProjectPreview project={project} />
        </div>

        {/* Stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map(tech => (
            <span key={tech} className="font-mono text-[9px] border border-[#27272a] px-2 py-1 text-muted">
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-4 flex items-center gap-4 font-mono text-[10px]">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent hover:text-white transition-colors"
            >
              [LIVE] <ExternalLink size={10} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted hover:text-white transition-colors"
            >
              [CODE] <ExternalLink size={10} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProject;
