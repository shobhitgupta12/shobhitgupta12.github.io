import type { Project } from '../../data/projects';

/**
 * Real screenshots of each live project, cropped to remove the browser chrome
 * and stored as lightweight JPEGs in /public/projects.
 */
const PREVIEW_SRC: Record<string, string> = {
  trustedhands: '/projects/trustedhands.jpg',
  'career-compass': '/projects/career-compass.jpg',
  meridian: '/projects/meridian.jpg',
  'arabian-nights': '/projects/mystiq.jpg',
  portfolio: '/projects/portfolio.jpg',
};

const GenericPreview = ({ project }: { project: Project }) => (
  <div className="relative h-full w-full overflow-hidden bg-[#0b0b0d] text-white">
    <div className="absolute -top-12 -right-8 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
    <div className="relative flex h-full flex-col justify-between p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-4 w-4 rounded bg-accent/70" />
          <span className="font-sans text-[9px] font-semibold">{project.title}</span>
        </div>
        <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[6.5px] text-white/50">APP</span>
      </div>
      <div>
        <div className="font-sans text-[15px] font-bold leading-tight">{project.title}</div>
        <p className="mt-1 max-w-[85%] font-sans text-[7px] leading-relaxed text-white/45">{project.subtitle}</p>
      </div>
      <div className="flex flex-wrap gap-1">
        {project.technologies.slice(0, 4).map(tech => (
          <span key={tech} className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[6px] text-white/50">
            {tech}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const ProjectPreview = ({ project }: { project: Project }) => {
  const src = PREVIEW_SRC[project.id];

  if (!src) return <GenericPreview project={project} />;

  return (
    <img
      src={src}
      alt={`${project.title} — ${project.subtitle}`}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  );
};

export default ProjectPreview;
