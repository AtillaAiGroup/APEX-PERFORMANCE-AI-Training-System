export interface Athlete {
  name: string;
  gender: string;
  age: number;
  height: number;
  weight: number;
  target: string;
  injuries: string;
  phone: string;
}

export interface Exercise {
  name: string;
  sets: string; // e.g., "4 x 8"
  rest: string; // e.g., "60 s"
  technique?: string; // Special instructions like "RP"
  videoUrl?: string; // Link to demonstration video
}

export interface DayPlan {
  dayTitle: string; // e.g., "روز اول"
  exercises: Exercise[];
}

export interface WorkoutProgram {
  athleteName: string;
  subscriptionCode: string;
  startDate: string;
  days: DayPlan[];
}

export enum AppState {
  UPLOAD = 'UPLOAD',
  ANALYZING = 'ANALYZING',
  SELECTION = 'SELECTION',
  PREVIEW = 'PREVIEW',
}