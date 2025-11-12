export interface WorkoutExercise {
  id: string;
  day_number: number;
  day_name: string;
  muscle_group: string;
  exercise_name: string;
  machine_name: string;
  sets: number;
  reps: string;
  gif_url: string;
  order_index: number;
  created_at: string;
}

export interface ExerciseCompletion {
  id: string;
  exercise_id: string;
  completed_at: string;
  completed_date: string;
}

export interface MotivationalMessage {
  id: string;
  message: string;
  created_at: string;
  is_visible: boolean;
}

export interface Task {
  id: string;
  task: string;
  is_completed: boolean;
  completed_at: string | null;
  created_at: string;
  order_index: number;
}

export interface MusicPlaylist {
  id: string;
  name: string;
  description: string;
  youtube_embed_url: string;
  thumbnail_url: string;
  order_index: number;
  created_at: string;
}
