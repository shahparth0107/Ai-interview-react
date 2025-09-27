const BANK = {
  easy: [
    "What is the difference between var, let, and const in JavaScript?",
    "Explain how React state updates work (setState/useState)."
  ],
  medium: [
    "How does the event loop and microtask queue work in Node.js?",
    "Describe how you would optimize a React app with expensive re-renders."
  ],
  hard: [
    "Design a scalable logging system for a Node.js microservice architecture.",
    "Explain React concurrent rendering and how Suspense fits into data fetching."
  ]
};

export const DURATIONS = { easy: 20, medium: 60, hard: 120 };

export function getStaticQuestions() {
  return [
    { id: 'E1', level: 'easy',   text: BANK.easy[0] },
    { id: 'E2', level: 'easy',   text: BANK.easy[1] },
    { id: 'M1', level: 'medium', text: BANK.medium[0] },
    { id: 'M2', level: 'medium', text: BANK.medium[1] },
    { id: 'H1', level: 'hard',   text: BANK.hard[0] },
    { id: 'H2', level: 'hard',   text: BANK.hard[1] },
  ];
}
