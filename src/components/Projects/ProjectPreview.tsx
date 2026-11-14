import type { Project } from '../../data/projects';

/**
 * Decorative in-card "screenshot" of each project, drawn in CSS so the cards
 * stay sharp and weightless. Never interactive — purely visual.
 */
const TrustedHandsPreview = () => (
  <div className="relative h-full w-full overflow-hidden bg-[#0a0a0c] text-white">
    <div className="absolute -top-14 -right-8 h-36 w-36 rounded-full bg-[#2563eb]/25 blur-3xl" />
    <div className="absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-[#10b981]/15 blur-3xl" />

    <div className="relative flex h-full flex-col p-3 sm:p-4">
      {/* App nav */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="grid h-4 w-4 place-items-center rounded bg-[#2563eb] text-[7px] font-bold leading-none">T</span>
          <span className="font-sans text-[9px] font-semibold tracking-tight">TrustedHands</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[7px] text-white/45">
          <span className="hidden sm:inline">Explore</span>
          <span className="hidden sm:inline">Bookings</span>
          <span>Profile</span>
          <span className="rounded-full border border-white/20 px-2 py-0.5 text-[7px] text-white/80">Sign in</span>
        </div>
      </div>

      {/* Hero */}
      <div className="flex flex-1 flex-col items-center justify-center px-1 text-center">
        <span className="rounded-full border border-[#2563eb]/40 bg-[#2563eb]/10 px-2 py-0.5 font-mono text-[6.5px] tracking-widest text-[#93c5fd]">
          AI-POWERED · HYPERLOCAL
        </span>
        <h4 className="mt-2 font-sans text-[14px] font-bold leading-tight sm:text-[17px]">
          Find trusted help<br />nearby, instantly.
        </h4>
        <p className="mt-1 max-w-[85%] font-sans text-[7px] leading-relaxed text-white/40">
          Book vetted local pros with AI-assisted matching.
        </p>
        <div className="mt-2 flex gap-1.5">
          <span className="rounded bg-white px-2 py-1 font-sans text-[7px] font-semibold text-black">Book a service</span>
          <span className="rounded border border-white/25 px-2 py-1 font-sans text-[7px] text-white/75">Become a provider</span>
        </div>
      </div>

      {/* Nearby pros */}
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[['Electrician', '4.9'], ['Plumber', '4.8'], ['Tutor', '5.0']].map(([role, rating]) => (
          <div key={role} className="rounded border border-white/10 bg-white/[0.04] p-1.5">
            <div className="flex items-center justify-between">
              <span className="font-sans text-[6.5px] text-white/75">{role}</span>
              <span className="font-mono text-[6px] text-amber-400">★{rating}</span>
            </div>
            <div className="mt-1 h-0.5 w-full rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-[#2563eb]/80" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const CareerCompassPreview = () => (
  <div className="relative h-full w-full overflow-hidden bg-[#f5f5f2] text-neutral-900">
    <div className="flex h-full flex-col p-3 sm:p-4">
      {/* App nav */}
      <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="grid h-4 w-4 place-items-center rounded bg-neutral-900 text-[7px] font-bold text-white">C</span>
          <span className="font-sans text-[9px] font-semibold tracking-tight">CareerCompass</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[6.5px] text-neutral-500">
          <span className="hidden sm:inline">Paths</span>
          <span className="hidden sm:inline">Mentors</span>
          <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-neutral-200 text-[6px] font-semibold text-neutral-700">S</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2 py-2">
        <div>
          <h4 className="font-sans text-[13px] font-bold leading-tight tracking-tight sm:text-[15px]">Your career map</h4>
          <p className="mt-0.5 font-sans text-[7px] text-neutral-500">Personalised paths, mentors and skill gaps.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-1.5">
          {[['Paths', '12'], ['Mentors', '8'], ['Matches', '24']].map(([label, value]) => (
            <div key={label} className="rounded-md border border-neutral-200 bg-white p-1.5">
              <div className="font-sans text-[11px] font-bold leading-none">{value}</div>
              <div className="mt-0.5 font-mono text-[6px] uppercase tracking-wider text-neutral-400">{label}</div>
            </div>
          ))}
        </div>

        {/* Recommended path */}
        <div className="rounded-md border border-neutral-200 bg-white p-2">
          <div className="flex items-center justify-between">
            <span className="font-sans text-[7.5px] font-semibold">Recommended path — Full-Stack</span>
            <span className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-[6px] text-white">72%</span>
          </div>
          <div className="mt-1.5 h-1 w-full rounded-full bg-neutral-200">
            <div className="h-full w-[72%] rounded-full bg-[#2563eb]" />
          </div>
          <div className="mt-1.5 flex gap-1">
            {['React', 'Node', 'APIs'].map(tag => (
              <span key={tag} className="rounded border border-neutral-200 px-1.5 py-0.5 font-mono text-[5.5px] text-neutral-500">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Trend bars */}
      <div className="flex h-6 items-end gap-1">
        {[35, 55, 42, 70, 58, 85, 64, 78].map((h, i) => (
          <div key={i} className="flex-1 rounded-t-sm bg-neutral-900/80" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  </div>
);

const ArabianNightsPreview = () => (
  <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0b1030] via-[#141033] to-[#2a1150] text-white">
    <div className="absolute inset-0 opacity-40" style={{
      backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(251,191,36,0.35) 0 1px, transparent 1px), radial-gradient(circle at 70% 15%, rgba(255,255,255,0.5) 0 1px, transparent 1px), radial-gradient(circle at 85% 70%, rgba(251,191,36,0.3) 0 1px, transparent 1px)',
      backgroundSize: '120px 90px, 160px 120px, 90px 110px',
    }} />
    <div className="absolute -bottom-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#7c3aed]/25 blur-3xl" />

    <div className="relative flex h-full flex-col p-3 sm:p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] leading-none">🌙</span>
          <span className="font-serif text-[9px] italic tracking-wide text-amber-200">Arabian Nights</span>
        </div>
        <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 font-mono text-[6.5px] text-amber-200">
          QUESTION 3 / 10
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <div className="rounded-lg border border-white/10 bg-black/25 p-2.5 backdrop-blur-sm">
          <div className="font-mono text-[6px] uppercase tracking-widest text-amber-300/70">The Tale of the Lamp</div>
          <div className="mt-1 font-serif text-[11px] leading-snug text-white sm:text-[12px]">
            Which object summons the genie?
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {[['A', 'A golden lamp', false], ['B', 'A silver ring', true], ['C', 'A glass bottle', false], ['D', 'A bronze key', false]].map(([letter, label, correct]) => (
              <div
                key={letter as string}
                className={`flex items-center gap-1.5 rounded border px-1.5 py-1 font-sans text-[6.5px] ${
                  correct
                    ? 'border-amber-300/70 bg-amber-300/15 text-amber-100'
                    : 'border-white/10 bg-white/[0.03] text-white/60'
                }`}
              >
                <span className={`grid h-2.5 w-2.5 place-items-center rounded-sm font-mono text-[5.5px] ${correct ? 'bg-amber-300 text-black' : 'bg-white/10 text-white/60'}`}>
                  {letter as string}
                </span>
                <span className="truncate">{label as string}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 flex items-center justify-center gap-1">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full ${i < 3 ? 'w-3 bg-amber-300' : 'w-1.5 bg-white/15'}`}
            />
          ))}
        </div>
      </div>
    </div>
  </div>
);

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
  switch (project.id) {
    case 'trustedhands':
      return <TrustedHandsPreview />;
    case 'career-compass':
      return <CareerCompassPreview />;
    case 'arabian-nights':
      return <ArabianNightsPreview />;
    default:
      return <GenericPreview project={project} />;
  }
};

export default ProjectPreview;
