export interface User {
  id: string;
  email: string;
  username: string;
  xp: number;
  streak: number;
  completedNotes: string[]; // Note IDs
  watchedVideos: string[]; // Video IDs
  solvedQuestions: Record<string, 'correct' | 'incorrect'>; // Question ID to status
  bookmarkedNotes: string[];
  bookmarkedVideos: string[];
  lastActiveDate?: string; // YYYY-MM-DD
}

export interface NoteItem {
  id: string;
  title: string;
  subject: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  readTime: string;
  summary: string;
  content: string; // Markdown or rich formatted text
  author: string;
}

export interface VideoItem {
  id: string;
  title: string;
  subject: string;
  youtubeId: string;
  duration: string;
  instructor: string;
  description: string;
}

export interface QuestionItem {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  subject: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Subject {
  id: string;
  name: string;
  iconName: string; // For lucide-react mapping
  color: string; // Tailwind class
}
