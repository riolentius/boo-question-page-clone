export const universes = [
  "#Music",
  "#Art",
  "#Anime",
  "#Games",
  "#Careers",
  "#Sports",
  "#Fitness",
  "#Travel",
  "#Relationships",
  "#LifeAdvice",
  "#Philosophy",
];

export const questions = {
  title:
    "What would you choose: a relationship full of love but unstable, or stable but without love?",
  meta: {
    label: "Relationship Dilemma",
    description:
      "A thought-provoking question about choosing between love and stability in relationships.",
    date: "December 24, 2025",
    likes: 699,
    comments: 420,
  },
};

export type Comment = {
  id: string;
  name: string;
  time: string;
  universe: string;
  tag: string[];
  stats: {
    label: string;
    value: string;
  }[];
  text: string;
  upvotes: number;
  replies: number;
  createdAt: number;
  mediaUrl?: string;
  mediaAlt?: string;
};

export const comments: Comment[] = [
  {
    id: "1",
    name: "Alice Johnson",
    time: "2 hours ago",
    universe: "#Relationships",
    tag: ["#Love", "#Stability", "#Relationships"],
    stats: [
      { label: "Thoughtful", value: "92%" },
      { label: "Direct", value: "88%" },
    ],
    text: "I believe that love is the foundation of any relationship. Without it, stability feels hollow. However, it's essential to find a balance that works for both partners.",
    upvotes: 12,
    replies: 42,
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
    mediaUrl: "/media/91-800x450.jpg",
    mediaAlt: "Optional comment media",
  },
  {
    id: "2",
    name: "Bob Smith",
    time: "5 hours ago",
    universe: "#LifeAdvice",
    tag: ["#Stability", "#Happiness"],
    stats: [
      { label: "Warm", value: "100%" },
      { label: "Spontaneous", value: "75%" },
    ],
    text: "Stability provides a sense of security that is crucial for long-term happiness. While love is important, I think it's possible to cultivate love over time in a stable environment.",
    upvotes: 55,
    replies: 42,
    createdAt: Date.now() - 5 * 60 * 60 * 1000,
  },
  {
    id: "3",
    name: "Catherine Lee",
    time: "1 day ago",
    universe: "#Philosophy",
    tag: ["#Love", "#Meaning"],
    stats: [
      { label: "Empathetic", value: "95%" },
      { label: "Supportive", value: "85%" },
    ],
    text: "In my opinion, a relationship without love lacks depth and meaning. Even if it's unstable at times, the presence of love can help couples navigate challenges together.",
    upvotes: 30,
    replies: 42,
    createdAt: Date.now() - 24 * 60 * 60 * 1000,
    mediaUrl: "/media/91-800x450.jpg",
    mediaAlt: "Optional comment media",
  },
];
