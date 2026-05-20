export interface Task {
  id: string;
  text: string;
  description?: string;
}

export interface Day {
  dayNumber: number;
  title: string;
  description: string;
  tasks: Task[];
}

export interface Week {
  weekNumber: number;
  title: string;
  focus: string;
  days: Day[];
}

export interface Month {
  monthNumber: number;
  title: string;
  description: string;
  icon: string;
  weeks: Week[];
}
