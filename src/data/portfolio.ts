import { profile, experience, education, background } from './profile.ts'
import { projects } from './projects.ts'

// October 2026 survey, Table 5.1. Each row counts first-place votes.
const questions: { label: string, question: string, rows: [string, number][] }[] = [
  {
    label: 'Priorities',
    question: 'What mattered most when choosing an EV?',
    rows: [['Driving range', 85], ['Price', 76], ['Charging time', 47]],
  },
  {
    label: 'Concerns',
    question: 'What made people hesitate?',
    rows: [['Running out of charge', 96], ['Battery safety', 85], ['Service and repairs', 27]],
  },
  {
    label: 'Policy',
    question: 'What should the government prioritise?',
    rows: [['Charging infrastructure', 115], ['Financial incentives', 70], ['Parking and toll benefits', 23]],
  },
]

const sample = 208
const inclined = 135

const commands = [
  { label: 'Apps', command: 'VS Code kholo', result: 'Opened Visual Studio Code.' },
  { label: 'Notes', command: 'Open Notepad and write Meeting at 5 PM', result: 'Typed “Meeting at 5 PM” in Notepad.' },
  { label: 'Memory', command: 'Remember that I prefer Python', result: 'Saved your preference locally.' },
]

export const seed = {
  profile, experience, education, background, projects, commands,
  survey: { questions, sample, inclined },
}

export type Portfolio = typeof seed
