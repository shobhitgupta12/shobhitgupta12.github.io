import { useState } from 'react'
import { Download } from 'lucide-react'

import { usePortfolio } from './portfolio'

function useSurvey() {
  const { survey } = usePortfolio()
  return { ...survey, percent: (votes: number) => (votes / survey.sample * 100).toFixed(1) + '%' }
}

export function StudyPreview() {
  const { questions, percent } = useSurvey()
  return (
    <figure className="study-preview">
      <figcaption>Top purchase priority</figcaption>
      {questions[0].rows.map(([name, votes]) => (
        <div key={name}>
          <span>{name}</span>
          <span className="meter"><span style={{ width: percent(votes) }} /></span>
          <strong>{percent(votes)}</strong>
        </div>
      ))}
    </figure>
  )
}

export default function EVStudy() {
  const { questions, sample, inclined, percent } = useSurvey()
  const [current, setCurrent] = useState(0)
  const { question, rows } = questions[current]

  return (
    <>
      <p className="credits">Shobhit Gupta <span>·</span> Supervised by Dr. Deepak Awasthi</p>
      <div className="survey-result">
        <div className="donut">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="44" />
            <circle cx="50" cy="50" r="44" pathLength={sample}
              strokeDasharray={inclined + ' ' + sample} transform="rotate(-90 50 50)" />
          </svg>
          <strong>{percent(inclined)}</strong>
        </div>
        <p><strong>{inclined} of {sample} people</strong> said they were inclined to buy an electric vehicle.</p>
      </div>
      <div className="switcher" role="group" aria-label="Survey question">
        {questions.map(({ label }, index) => (
          <button key={label} aria-pressed={index === current} onClick={() => setCurrent(index)}>
            {label}
          </button>
        ))}
      </div>
      <figure aria-live="polite" aria-atomic="true">
        <figcaption>{question}</figcaption>
        <p>Share of respondents who ranked each option first</p>
        {rows.map(([name, votes]) => (
          <div className="bar" key={name}>
            <span>{name}</span><strong>{percent(votes)}</strong>
            <div aria-hidden="true"><div style={{ width: percent(votes) }} /></div>
          </div>
        ))}
      </figure>
      <p className="method">I used logistic regression to explore how buying priorities and policy preferences related to interest in EVs.
        The survey covered 20 Indian states and union territories, but 83% of respondents were students. The results may differ for other buyers.</p>
      <a className="primary" href="/ev-adoption.pdf?v=367d318c" download="EV_Adoption_Report.pdf"><Download size={17} /> Full report (PDF, 45 pages)</a>
    </>
  )
}
