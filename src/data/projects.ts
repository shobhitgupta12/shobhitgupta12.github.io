export type Project = {
  id: string
  title: string
  summary: string
  tools: string[]
} & ({
  category: 'Web apps'
  app: {
    details: string
    preview: string
    live?: string
    secondaryLink?: { label: string, href: string }
    source?: string
  }
} | {
  category: 'Research' | 'Desktop'
  app?: never
})

export const projects: Project[] = [
  {
    id: 'prepos',
    category: 'Web apps',
    title: 'PrepOS',
    summary: 'Plan daily interview practice and track coding problems, CS topics and MERN projects.',
    tools: ['React', 'React Router', 'Recharts', 'Vite'],
    app: {
      preview: 'PrepOS dashboard showing coding progress, today’s study plan and weekly study hours',
      details: 'I built PrepOS to turn Striver’s A2Z sheet into daily practice sets. I can set different targets for college days and weekends. Unfinished problems roll over to the next study day, and the dashboard shows what’s due for revision.',
      live: 'https://shobhit-prep-os.vercel.app/',
      secondaryLink: { label: 'A2Z planner', href: 'https://shobhit-prep-os.vercel.app/a2z' },
    },
  },
  {
    id: 'trustedhands',
    category: 'Web apps',
    title: 'TrustedHands',
    summary: 'Find and book verified local professionals across 12 service categories.',
    tools: ['React', 'Node.js', 'Express', 'MongoDB'],
    app: {
      preview: 'TrustedHands homepage with service search and booking options',
      details: 'Upload a photo of a repair and the AI assistant helps you figure out who to call. I built the booking flow, provider ratings, JWT authentication and real-time notifications.',
      live: 'https://trusted-hand.vercel.app/',
      source: 'https://github.com/shobhitgupta12/Trusted-Hands-main',
    },
  },
  {
    id: 'jarvis',
    category: 'Desktop',
    title: 'JARVIS',
    summary: 'A local Windows assistant that opens apps, finds files and takes notes using English and Hinglish commands.',
    tools: ['Windows', 'Ollama', 'Speech recognition'],
  },
  {
    id: 'ev',
    category: 'Research',
    title: 'EV adoption in India',
    summary: 'What matters most when choosing an electric car? Driving range beat price by nine votes in a survey of 208 people.',
    tools: ['Survey analysis', 'Logistic regression'],
  },
  {
    id: 'meridian',
    category: 'Web apps',
    title: 'Meridian',
    summary: 'A trading dashboard for spotting breakouts and planning risk.',
    tools: ['React', 'TypeScript', 'Tailwind CSS'],
    app: {
      preview: 'Meridian market overview with candlestick chart and breakout scanner',
      details: 'Track prices, scan for breakouts and size a trade alongside its candlestick chart. I’m still developing the workspace.',
      live: 'https://meridian-trading-app.vercel.app/',
    },
  },
  {
    id: 'career-compass',
    category: 'Web apps',
    title: 'CareerCompass',
    summary: 'Explore career paths with 10 aptitude and interest quizzes and a directory of 30+ government colleges.',
    tools: ['Next.js', 'FastAPI', 'MongoDB', 'Firebase'],
    app: {
      preview: 'CareerCompass homepage showing quiz, career and college guidance',
      details: 'I built the frontend and recommendation logic to help students plan their next step after Class 10 or 12. The app maps courses to careers, tracks admissions and offers guidance through a Gemini chatbot. PEC selected it for Smart India Hackathon 2025.',
      live: 'https://matricks.vercel.app/',
      source: 'https://github.com/shobhitgupta12/CareercompassFinal',
    },
  },
  {
    id: 'mystiq',
    category: 'Web apps',
    title: 'Arabian Nights Quiz Challenge',
    summary: 'MystiQ is a multiplayer quiz for PECathon with live scoring in English and Hindi.',
    tools: ['Next.js', 'React', 'Tailwind CSS', 'Google OAuth'],
    app: {
      preview: 'MystiQ quiz homepage with language options, multiplayer and leaderboard',
      details: 'Players sign in with Google and compete in real time. I built the quiz interface and an admin panel for managing questions and running live rounds at PECathon.',
      live: 'https://pecathonfinal1one1.vercel.app/',
      source: 'https://github.com/shobhitgupta12/ArabianNightsQuizChallenge',
    },
  },
  {
    id: 'portfolio',
    category: 'Web apps',
    title: 'Interactive portfolio',
    summary: 'Explore my work through a terminal-style interface, an interactive skill map and a 3D particle scene.',
    tools: ['React', 'TypeScript', 'Three.js', 'GSAP'],
    app: {
      preview: 'Shobhit Gupta’s interactive portfolio with a hat formed from white particles',
      details: 'I built this portfolio with React and Three.js. Switch the particle shapes on the home screen, then explore my projects and the connections between my skills.',
      live: 'https://shobhit-portfolio-plum.vercel.app/',
      source: 'https://github.com/shobhitgupta12/Shobhit_portfolio',
    },
  },
]
