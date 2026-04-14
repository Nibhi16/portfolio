export const projectData = [
  {
    title: 'SmartSplit',
    period: 'May 2025',
    problem:
      'Group expenses get messy fast, especially when reminders and settlements are manual.',
    approach:
      'Built fair-share and settlement logic with secure auth, then automated reminder workflows through cron + Inngest. Added an AI chatbot for natural-language balance queries.',
    tech: ['React', 'Convex', 'Inngest', 'Authentication'],
    layout: 'wide',
  },
  {
    title: 'Federated Heart-Disease FL',
    period: 'Nov 2025',
    problem:
      'Training medical models with centralized data raises obvious privacy concerns.',
    approach:
      'Developed a federated MLP with client-level partitions and differential-privacy-aware training so raw data stays local during collaborative training rounds.',
    tech: ['Python', 'TensorFlow', 'Flower', 'Differential Privacy'],
    layout: 'offset',
  },
  {
    title: 'Real-Time Demand Forecasting System',
    period: '2026',
    problem:
      'Batch forecasting misses how demand shifts moment-to-moment when data keeps arriving.',
    approach:
      'Built a Kafka producer-consumer streaming pipeline that processes continuous data and triggers fresh predictions with lightweight models. Added basic resource-aware behavior to simulate practical constraints like latency, compute limits, and scalability trade-offs.',
    tech: ['Python', 'Apache Kafka', 'Scikit-learn', 'Pandas'],
    layout: 'wide',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    items: ['React.js', 'Tailwind CSS', 'HTML', 'CSS', 'ShadCN UI'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Clerk', 'Convex', 'Inngest'],
  },
  {
    title: 'ML',
    items: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'TensorFlow',
      'Federated Learning (Flower)',
      'Differential Privacy',
    ],
  },
  {
    title: 'Tools',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'Vercel',
      'Jupyter Notebook',
      'VS Code',
      'PostgreSQL',
      'MySQL',
      'Firebase',
      'Prisma',
      'Drizzle ORM',
      'Neon',
    ],
  },
]
