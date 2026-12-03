// Everything on the site comes from this file. Update it to change the content.

export const PROFILE = {
  name: 'Mubarak Asude',
  fullName: 'Mubarak Olasunkanmi Asude',
  title: 'Frontend Engineer',
  location: 'Lagos, Nigeria',
  email: 'mubarakasude@gmail.com',
  github: 'https://github.com/holarsunkanmi',
  linkedin: 'https://www.linkedin.com/in/mubarak-asude-4738ab25a',
  website: 'https://mubarakasude.vercel.app',
  cv: '/Mubarak-Asude-CV.pdf',
  intro:
    'I build fast, accessible web applications with React and Next.js: from Figma designs to responsive, mobile-first interfaces that work for everyone, including keyboard and screen-reader users.',
  about: [
    'I’m a frontend engineer with 3+ years of experience, currently building loan and banking platforms at Simplify Technology. My work sits where product, design and engineering meet: turning complex requirements into interfaces that feel simple.',
    'I care about the details users feel, from render performance and well-structured state to focus management and colour contrast. I’m also growing my backend skills in Go and PostgreSQL, and studying for a Master of Information Technology at the University of Lagos.',
  ],
  stats: [
    ['3+', 'years building for the web'],
    ['8', 'portfolio apps shipped'],
    ['0', 'axe accessibility violations across them'],
  ],
}

const repo = (name) => `https://github.com/holarsunkanmi/${name}`

export const PROJECTS = [
  {
    slug: 'ecommerce-store',
    name: 'Lumen Market',
    kind: 'E-commerce store',
    image: '/projects/store.webp',
    summary: 'A full shopping flow: filterable catalogue, product pages, a Redux cart and a checkout with GOV.UK-style validation.',
    tags: ['Next.js', 'Redux Toolkit', 'next/image', 'Forms'],
    live: 'https://lumenmarket-mubarak.vercel.app',
    code: repo('ecommerce-store'),
    featured: true,
  },
  {
    slug: 'kanban-board',
    name: 'Taskflow',
    kind: 'Kanban board',
    image: '/projects/kanban.webp',
    summary: 'Drag-and-drop task board that also works with the keyboard alone, with screen-reader announcements for every move.',
    tags: ['Next.js', 'Redux Toolkit', 'dnd-kit', 'Keyboard a11y'],
    live: 'https://taskflow-kanban-mubarak.vercel.app',
    code: repo('kanban-board'),
    featured: true,
  },
  {
    slug: 'weather-dashboard',
    name: 'Skycast',
    kind: 'Weather dashboard',
    image: '/projects/weather.webp',
    summary: 'Live forecasts from Open-Meteo with an accessible city combobox, a hand-built SVG chart and a table view.',
    tags: ['Next.js', 'REST API', 'SVG charts', 'Combobox'],
    live: 'https://skycast-mubarak.vercel.app',
    code: repo('weather-dashboard'),
    featured: true,
  },
  {
    slug: 'job-application-wizard',
    name: 'Application wizard',
    kind: 'Multi-step form',
    image: '/projects/wizard.webp',
    summary: 'Four-step job application with per-step validation, an error summary, autosaved drafts and a review page.',
    tags: ['Next.js', 'Form UX', 'Validation', 'WCAG 2.2'],
    live: 'https://apply-wizard-mubarak.vercel.app',
    code: repo('job-application-wizard'),
    featured: true,
  },
  {
    slug: 'expense-tracker',
    name: 'Ledgerly',
    kind: 'Expense tracker',
    image: '/projects/expense.webp',
    summary: 'Track income and spending with budgets for each category, charts, sortable tables, undo and CSV export.',
    tags: ['Next.js', 'Data viz', 'Tables'],
    live: 'https://ledgerly-mubarak.vercel.app',
    code: repo('expense-tracker'),
  },
  {
    slug: 'movie-discovery',
    name: 'Showscout',
    kind: 'TV show discovery',
    image: '/projects/shows.webp',
    summary: 'Search and browse TV shows from the TVMaze API, filter by genre and save a watchlist with Redux.',
    tags: ['Next.js', 'Redux Toolkit', 'REST API'],
    live: 'https://showscout-mubarak.vercel.app',
    code: repo('movie-discovery'),
  },
  {
    slug: 'chat-app-ui',
    name: 'Relay',
    kind: 'Chat app UI',
    image: '/projects/chat.webp',
    summary: 'Messaging interface with unread counts, typing indicators, simulated replies and smart scroll handling.',
    tags: ['Next.js', 'Redux Toolkit', 'Thunks'],
    live: 'https://relay-chat-mubarak.vercel.app',
    code: repo('chat-app-ui'),
  },
  {
    slug: 'quiz-flashcards',
    name: 'Recall',
    kind: 'Quiz & flashcards',
    image: '/projects/quiz.webp',
    summary: 'Timed frontend quizzes with explanations, flip-card study mode and saved score history.',
    tags: ['Next.js', 'Timers', 'Animation'],
    live: 'https://recall-quiz-mubarak.vercel.app',
    code: repo('quiz-flashcards'),
  },
]

export const EXPERIENCE = [
  {
    company: 'Simplify Technology',
    role: 'Software Engineer (Frontend)',
    period: 'Jan 2024 – Present',
    points: [
      'Build and maintain the frontend of high-traffic loan and banking platforms with React and Next.js.',
      'Restructured application state with Redux, cutting unnecessary re-renders on key screens.',
      'Integrate REST APIs with the backend team, handling loading, error and empty states.',
      'Turn complex Figma designs into responsive, accessible, mobile-first interfaces.',
      'Write the team’s component guidelines, architecture notes and API data-flow docs.',
    ],
  },
  {
    company: 'Cittanuvola',
    role: 'Software Engineering Intern',
    period: 'Jan 2023 – Sep 2023',
    points: [
      'Built reusable UI components in JavaScript and React for a shared component library.',
      'Integrated third-party APIs and libraries while keeping cross-browser compatibility.',
      'Found and fixed rendering bottlenecks to improve page speed and retention.',
    ],
  },
]

export const SKILLS = [
  ['Languages', ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'SQL', 'Go']],
  ['Frontend', ['React', 'Next.js', 'Redux Toolkit', 'RTK Query', 'Tailwind CSS', 'Formik']],
  ['Practices', ['Accessibility (WCAG 2.2)', 'Responsive design', 'Performance', 'REST APIs', 'State management']],
  ['Tools', ['Git & GitHub', 'Vercel', 'Figma', 'axe DevTools', 'Lighthouse', 'PostgreSQL']],
]

export const EDUCATION = [
  ['University of Lagos', 'Master of Information Technology', 'In progress'],
  ['Lagos State University', 'B.Sc. Computer Science', '2018 – 2022'],
]
