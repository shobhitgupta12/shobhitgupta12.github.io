import { useState } from 'react'
import { ArrowUpRight, AudioLines, Check, Mail } from 'lucide-react'
import { usePortfolio } from './portfolio'

export function JarvisPreview({ index = 0 }: { index?: number }) {
  const { command, result } = usePortfolio().commands[index]
  return (
    <figure className="command-preview" aria-live="polite">
      <figcaption><AudioLines size={22} /> JARVIS <span>Command preview</span></figcaption>
      <div className="prompt">{command}</div>
      <div className="reply"><Check size={16} /> {result}</div>
    </figure>
  )
}

export function JarvisDemo() {
  const { commands, profile } = usePortfolio()
  const [index, setIndex] = useState(0)
  return (
    <>
      <p>My Windows assistant supports push-to-talk, typed commands and local AI chat. Pick an example to see how it works.</p>
      <div className="switcher" role="group" aria-label="Command examples">
        {commands.map(({ label }, i) => (
          <button key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>{label}</button>
        ))}
      </div>
      <JarvisPreview index={index} />
      <p className="method">This simulation runs in the browser. It has no access to your microphone, files or apps.</p>
      <div className="actions">
        <a className="primary" href={'mailto:' + profile.email + '?subject=JARVIS%20project'}><Mail size={17} /> Ask about JARVIS</a>
        <a className="text-link" href="https://github.com/shobhitgupta12/shobhit_customized_jarvis" target="_blank" rel="noreferrer">
          View on GitHub <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  )
}
