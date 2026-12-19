import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Mail, MapPin, X } from 'lucide-react'
import { usePortfolio } from './portfolio'
import type { Project } from './data/projects'
import BooksPage from './BooksPage'
import EVStudy, { StudyPreview } from './EVStudy'
import { JarvisPreview, JarvisDemo } from './Jarvis'

function SocialLinks() {
  const { profile } = usePortfolio()
  return (
    <>
      <a className="social" href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.17.09 1.79 1.2 1.79 1.2 1.03 1.78 2.72 1.27 3.39.98.1-.75.4-1.26.73-1.55-2.58-.29-5.29-1.29-5.29-5.73 0-1.26.45-2.3 1.2-3.12-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.8 0c2.21-1.5 3.18-1.19 3.18-1.19.64 1.6.24 2.78.12 3.07a4.49 4.49 0 0 1 1.19 3.12c0 4.45-2.72 5.43-5.31 5.72.42.36.79 1.06.79 2.14v3.17c0 .31.2.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>
        </svg>
      </a>
      <a className="social" href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.4 8.4h3.2v10.2H4.4ZM6 4.3a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 1 0 0-3.7Zm4 5.1h3v1.4h.04a3.4 3.4 0 0 1 3.04-1.67c3.26 0 3.87 2.15 3.87 4.95v5.52h-3.18v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.9 1.27-1.9 2.6v4.98H10Z"/>
        </svg>
      </a>
    </>
  )
}

function ProjectDetails({ project, dismiss }: { project: Project, dismiss: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { title, app, id } = project
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog className={app ? "app-dialog" : "study-dialog"} ref={ref} aria-labelledby="case-title" onCancel={dismiss}
      onClick={event => { if (event.target === event.currentTarget) dismiss() }}>
      <div className="detail">
        <div className="section-head">
          <h2 id="case-title">{title}</h2>
          <button className="close" aria-label="Close project" onClick={dismiss}><X size={21} /></button>
        </div>
        {app ? (
          <>
            <img src={'/projects/' + id + '.jpg'} alt={app.preview} />
            <p>{app.details}</p>
            <div className="actions">
              {app.live && <a className="primary" href={app.live} target="_blank" rel="noreferrer">Open app <ArrowUpRight size={17} /></a>}
              {app.secondaryLink && (
                <a className="text-link" href={app.secondaryLink.href} target="_blank" rel="noreferrer">
                  {app.secondaryLink.label} <ArrowUpRight size={16} />
                </a>
              )}
              {app.source && <a className="text-link" href={app.source} target="_blank" rel="noreferrer">View code <ArrowUpRight size={16} /></a>}
            </div>
          </>
        ) : project.category === 'Desktop' ? <JarvisDemo /> : <EVStudy />}
      </div>
    </dialog>
  )
}

const filters = ['All', 'Web apps', 'Desktop', 'Research'] as const

function Projects() {
  const { projects } = usePortfolio()
  const [selected, select] = useState<Project | null>(null)
  const [filter, setFilter] = useState<typeof filters[number]>('All')
  const visible = projects.filter(project => filter === 'All' || project.category === filter)

  // Project anchors are mounted only after the portfolio data loads.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <section id="projects">
      <div className="section-head">
        <h2>Selected projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(label => (
            <button key={label} aria-pressed={label === filter} onClick={() => setFilter(label)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="projects">
        {visible.map(project => (
          <article key={project.id} id={project.id} className={project.id}>
            {project.app ? (
              <div className="preview">
                <img src={'/projects/' + project.id + '.jpg'} alt={project.app.preview} />
              </div>
            ) : project.category === 'Desktop' ? <JarvisPreview /> : <StudyPreview />}
            <div className="project-info">
              <h3>
                <button className="title" onClick={() => select(project)} aria-haspopup="dialog">
                  {project.title}<ArrowUpRight size={20} />
                </button>
              </h3>
              <p>{project.summary}</p>
              <ul>{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      {selected && <ProjectDetails project={selected} dismiss={() => select(null)} />}
    </section>
  )
}

function Timeline({ items }: { items: ReturnType<typeof usePortfolio>['experience'] }) {
  return (
    <ol>
      {items.map(item => (
        <li key={item.company}>
          <span>{item.period}</span>
          <div>
            <h3>{item.role} <span>at {item.company}</span></h3>
            <p>{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

const READING_HASH = '#library'

function isReadingListOpen() {
  return window.location.hash === READING_HASH
}

export default function App() {
  const { profile, experience, education, background } = usePortfolio()
  const [readingListOpen, setReadingListOpen] = useState(isReadingListOpen)
  const wasOpen = useRef(readingListOpen)
  const openedFromSite = useRef(false)
  const returnScroll = useRef(0)
  const restoreScroll = useRef(false)
  const focusTrigger = useRef(false)
  const triggerRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const syncView = () => {
      const nextOpen = isReadingListOpen()
      if (!nextOpen && wasOpen.current) {
        restoreScroll.current = true
        focusTrigger.current = true
      }
      wasOpen.current = nextOpen
      setReadingListOpen(nextOpen)
    }
    window.addEventListener('hashchange', syncView)
    return () => window.removeEventListener('hashchange', syncView)
  }, [])

  useLayoutEffect(() => {
    if (readingListOpen) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [readingListOpen])

  useEffect(() => {
    if (!readingListOpen) {
      if (restoreScroll.current) {
        restoreScroll.current = false
        window.scrollTo({ top: returnScroll.current, behavior: 'instant' })
      }
      if (focusTrigger.current) {
        focusTrigger.current = false
        triggerRef.current?.focus({ preventScroll: true })
      }
    }
    document.title = readingListOpen ? 'Books I’ve Read — Shobhit Gupta' : 'Shobhit Gupta — Portfolio'
    document.body.classList.toggle('reading-open', readingListOpen)
  }, [readingListOpen])

  useEffect(() => () => {
    document.title = 'Shobhit Gupta — Portfolio'
    document.body.classList.remove('reading-open')
  }, [])

  const closeReadingList = useCallback(() => {
    if (openedFromSite.current) {
      window.history.back()
      return
    }
    wasOpen.current = false
    returnScroll.current = 0
    restoreScroll.current = true
    focusTrigger.current = true
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setReadingListOpen(false)
  }, [])

  useEffect(() => {
    if (!readingListOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeReadingList()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [readingListOpen, closeReadingList])

  const rememberReadingListOrigin = () => {
    returnScroll.current = window.scrollY
    openedFromSite.current = true
  }

  if (readingListOpen) return <BooksPage onClose={closeReadingList} />

  return (
    <>
      <header id="top">
        <a href="#top" className="logo" aria-label="Shobhit Gupta home">SG<span>.</span></a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a className="resume" href={profile.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={16} /></a>
        </nav>
      </header>
      <main>
        <div className="hero">
          <div className="intro">
            <h1>{profile.name}<span>.</span></h1>
            <div className="role">
              {profile.role}
              <span><MapPin size={16} />{profile.location}</span>
            </div>
            <p className="bio">{profile.bio}</p>
            <div className="actions">
              <a className="primary" href={'mailto:' + profile.email}><Mail size={18} /> Get in touch</a>
              <SocialLinks />
            </div>
          </div>
          <img className="portrait" src="/developer.webp" width="1050" height="700" alt="" fetchPriority="high" />
        </div>
        <Projects />
        <section id="experience">
          <h2>Experience</h2>
          <Timeline items={experience} />
        </section>
        <section id="about">
          <div className="section-head">
            <h2>About me</h2>
            <a className="text-link" href={profile.leetcode} target="_blank" rel="noreferrer">
              LeetCode profile <ArrowUpRight size={16} />
            </a>
          </div>
          <Timeline items={education} />
          <div className="background">
            {background.map(({ title, rows }) => (
              <details key={title}>
                <summary>{title}</summary>
                <dl>
                  {rows.map(([heading, text]) => (
                    <div key={heading}><dt>{heading}</dt><dd>{text}</dd></div>
                  ))}
                </dl>
              </details>
            ))}
            <details>
              <summary>Learning resources</summary>
              <p>I practise algorithms in Python with Striver’s A2Z sheet and Love Babbar’s lessons. For web development, I follow Chai aur Code.</p>
              <div className="resources">
                {[
                  ['My takeUforward profile', profile.tuf],
                  ['Striver’s A2Z', 'https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z'],
                  ['Love Babbar', 'https://www.youtube.com/@LoveBabbar'],
                  ['Chai aur Code', 'https://www.youtube.com/@chaiaurcode'],
                ].map(([label, url]) => (
                  <a className="text-link" key={label} href={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={15} /></a>
                ))}
              </div>
            </details>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div>
          <h2>Let’s talk.</h2>
          <a className="text-link" href={'mailto:' + profile.email}>{profile.email} <ArrowUpRight size={18} /></a>
        </div>
        <a href="#top">Back to top <ArrowUp size={16} /></a>
      </footer>
      <a
        className="reading-trigger"
        href={READING_HASH}
        ref={triggerRef}
        onClick={rememberReadingListOrigin}
        aria-label="Open reading list"
      >
        <span aria-hidden="true">+</span>
      </a>
    </>
  )
}
