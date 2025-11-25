export const courses = [
  {
    id: "react-basics",
    title: "React — From Zero to Hero",
    thumbnail: "https://placehold.co/400x200?text=React",
    category: "Frontend",
    description: "Learn React fundamentals with projects.",
    lessons: [
      { id: "l1", title: "Intro to React", duration: "6:30", videoUrl: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4", content: "Welcome to React..." },
      { id: "l2", title: "Components & Props", duration: "8:45", videoUrl: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4", content: "Using components..." },
      { id: "l3", title: "State & Hooks", duration: "12:00", videoUrl: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4", content: "useState, useEffect..." }
    ],
    quiz: {
      questions: [
        { id: "q1", question: "What is JSX?", options: ["JSX is a templating language", "JSX is JavaScript XML", "JSX is CSS"], answer: 1 },
        { id: "q2", question: "Which hook for side-effects?", options: ["useEffect", "useState", "useRef"], answer: 0 }
      ]
    }
  },
  {
    id: "redux-essentials",
    title: "State Management with Redux Toolkit",
    thumbnail: "https://placehold.co/400x200?text=Redux",
    category: "Frontend",
    description: "Modern Redux using RTK and patterns.",
    lessons: [
      { id: "r1", title: "Redux Core Concepts", duration: "9:00", videoUrl: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4", content: "Actions, reducers..." }
    ],
    quiz: { questions: [] }
  }
];
