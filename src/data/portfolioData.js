export const projectData = [
  {
    title: 'SmartSplit',
    period: 'May 2025',
    summary:
      'A group expense app that keeps settlements clear, reminders automatic, and balance checks easy.',
    problem:
      'Splitting money in groups usually turns messy when reminders and settlements are handled manually.',
    approach:
      'I built fair-share and settlement logic, added secure authentication, and automated reminders with background workflows. I also added an AI chatbot so users can ask for balances and expense summaries in plain language.',
    tech: ['React', 'Convex', 'Inngest', 'Authentication'],
    layout: 'wide',
    github: 'https://github.com/Nibhi16/SmartSplit',
    live: 'https://smart-split-zm2f.vercel.app/',
  },
  {
    title: 'Federated Learning for Heart-Disease Prediction',
    period: 'Nov 2025',
    summary:
      'A privacy-first federated learning setup where model training is shared, but patient data is not.',
    problem:
      'Medical prediction models are useful, but centralizing sensitive health data creates privacy risks.',
    approach:
      'I trained an MLP using Flower with client-wise partitions and differential privacy-aware training, so raw data stays local while clients still contribute to a shared model.',
    tech: ['Python', 'TensorFlow', 'Flower', 'Differential Privacy'],
    layout: 'offset',
    github: 'https://github.com/Nibhi16/federated_mlp',
  },
  {
    title: 'Real-Time Demand Forecasting System',
    period: '2026',
    summary:
      'A streaming forecasting pipeline that updates predictions continuously instead of waiting for batch jobs.',
    problem:
      'Traditional batch predictions miss quick demand shifts when data keeps arriving in real time.',
    approach:
      'I built a Kafka producer-consumer pipeline to process streaming input and trigger frequent predictions with lightweight models. I also added simple resource-aware logic to reflect real constraints like latency, compute limits, and scale.',
    tech: ['Python', 'Apache Kafka', 'Scikit-learn', 'Pandas'],
    layout: 'wide',
    github: 'https://github.com/Nibhi16/demand-forecasting-system',
    live: 'https://demand-forecasting-system-xkfwyws6pker6laf6ji8zh.streamlit.app/',
    apiDocs: 'https://demand-api-bsbz.onrender.com/docs',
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
