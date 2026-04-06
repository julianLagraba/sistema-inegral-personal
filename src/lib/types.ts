// ===== ITINERARY TYPES =====
export type Category = 'trabajo' | 'estudio' | 'gym' | 'ocio' | 'fisica' | 'analisis' | 'legislacion';

export interface TimeBlock {
  id: string;
  start: string;
  end: string;
  label: string;
  category: Category;
}

export interface DaySchedule {
  day: string;
  blocks: TimeBlock[];
}

// ===== GYM / NUTRITION TYPES =====
export interface MacroEntry {
  date: string;
  proteins: number;
  calories: number;
}

export interface WeightEntry {
  date: string;
  weight: number;
}

export interface GymGoals {
  proteinGoal: number;
  calorieGoal: number;
  targetWeight: number;
}

export interface ExerciseSet {
  sets: number;
  reps: string;
  notes: string;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  notes: string;
}

export interface TrainingDay {
  id: string;
  name: string;
  exercises: Exercise[];
}

// ===== KANBAN TYPES =====
export type KanbanStatus = 'todo' | 'inprogress' | 'done';

export interface KanbanTicket {
  id: string;
  title: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high';
  status: KanbanStatus;
  createdAt: string;
}

// ===== NOTES TYPES =====
export interface StickyNote {
  id: string;
  content: string;
  color: string;
  createdAt: string;
  linkedUrl?: string;
}

// ===== APP STATE =====
export interface AppState {
  schedule: DaySchedule[];
  macros: MacroEntry[];
  weights: WeightEntry[];
  gymGoals: GymGoals;
  trainingDays: TrainingDay[];
  kanban: KanbanTicket[];
  notes: StickyNote[];
}
