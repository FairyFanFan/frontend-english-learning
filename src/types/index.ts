// 前端开发英文词汇类型定义
export interface FrontendTerm {
  id: string;
  english: string;
  chinese: string;
  category: TermCategory;
  difficulty: DifficultyLevel;
  description: string;
  examples: string[];
  pronunciation?: string;
  relatedTerms: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type TermCategory = 
  | 'html' 
  | 'css' 
  | 'javascript' 
  | 'react' 
  | 'vue' 
  | 'angular' 
  | 'typescript' 
  | 'nodejs' 
  | 'tools' 
  | 'concepts' 
  | 'testing' 
  | 'deployment';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

// 费曼学习法步骤
export interface FeynmanStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  instructions: string;
  isCompleted: boolean;
  completedAt?: Date;
}

// 学习进度
export interface LearningProgress {
  termId: string;
  currentStep: number;
  totalSteps: number;
  masteryLevel: number; // 0-100
  lastStudied: Date;
  studyCount: number;
  correctAnswers: number;
  totalAnswers: number;
}

// 练习类型
export interface PracticeSession {
  id: string;
  type: PracticeType;
  terms: FrontendTerm[];
  startTime: Date;
  endTime?: Date;
  score?: number;
  answers: PracticeAnswer[];
}

export type PracticeType = 
  | 'multiple-choice' 
  | 'fill-in-blank' 
  | 'translation' 
  | 'pronunciation' 
  | 'explanation';

export interface PracticeAnswer {
  termId: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timeSpent: number; // 秒
}

// 学习统计
export interface LearningStats {
  totalTerms: number;
  masteredTerms: number;
  inProgressTerms: number;
  studyStreak: number;
  totalStudyTime: number; // 分钟
  averageScore: number;
  categoryProgress: Record<TermCategory, number>;
}
