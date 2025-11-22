export enum Difficulty {
  BEGINNER = 'Anfänger',
  INTERMEDIATE = 'Fortgeschritten',
  PRO = 'Profi'
}

export enum Category {
  TYPESCRIPT = 'TypeScript',
  PYTHON = 'Python',
  JAVA = 'Java',
  CPP = 'C++'
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
}

export interface Quiz {
  id: string;
  questions: QuizQuestion[];
  passingScorePercent: number; // e.g. 70 for 70%
  rewardPoints: number;
}

export interface Lesson {
  id: string;
  title: string;
  content: string; // Markdown content
  codeExample?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  category: Category;
  lessons: Lesson[];
  quiz?: Quiz;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: number;
}

export interface UserProfile {
  totalPoints: number;
  completedCourseIds: string[];
  rank: string;
}

export const RANKS = [
  { name: 'Code Novize', minPoints: 0 },
  { name: 'Script Lehrling', minPoints: 200 },
  { name: 'Syntax Zauberer', minPoints: 600 },
  { name: 'Algorithmus Architekt', minPoints: 1200 },
  { name: 'Polyglot Legende', minPoints: 2500 },
];