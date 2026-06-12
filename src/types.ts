export enum ExerciseType {
  QUIZ = "QUIZ",
  FILL_BLANKS = "FILL_BLANKS",
  CODE_ORDER = "CODE_ORDER",
  CONSOLE_SANDBOX = "CONSOLE_SANDBOX",
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  title: string;
  instruction: string;
  
  // For QUIZ
  quizOptions?: string[];
  correctOptionIndex?: number;
  
  // For FILL_BLANKS
  // Text with "__" replacements
  blankedText?: string;
  // Options that can fit into "__"
  blankOptions?: string[];
  // Correct answers in sequence
  correctBlanks?: string[];
  
  // For CODE_ORDER
  unorderedLines?: string[];
  correctLinesOrder?: string[]; // The order of lines that works
  
  // For CONSOLE_SANDBOX
  initialCode?: string;
  problemDescription?: string;
  expectedOutputs?: string[];
  contextInstructions?: string;
}

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  exercises: Exercise[];
  xpReward: number;
}

export interface ModuleUnit {
  id: string;
  title: string;
  colorClass: string; // Tailwind color theme for this unit node
  lessons: Lesson[];
}

export interface UserStats {
  xp: number;
  gems: number;
  hearts: number;
  streak: number;
  lastActiveDate: string | null;
  completedLessons: string[]; // List of completed lessonId's
  completedModules: string[];
}
