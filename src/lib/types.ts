// Modelo de datos base (Fase 0). Se ampliará en fases siguientes.

/** Ejercicio del catálogo del usuario. */
export interface Exercise {
  id: string;
  user_id: string;
  name: string;
  muscle_group: string | null;
  notes: string | null;
  /** Enlace al reel/vídeo de ejemplo (Instagram u otro). */
  video_url: string | null;
  created_at: string;
}

/** Sesión de entrenamiento (un día de entreno). */
export interface Workout {
  id: string;
  user_id: string;
  date: string;
  notes: string | null;
  created_at: string;
}

/** Serie realizada dentro de una sesión, para un ejercicio. */
export interface WorkoutSet {
  id: string;
  workout_id: string;
  exercise_id: string;
  set_number: number;
  reps: number | null;
  weight: number | null;
}

/** Datos que llegan al compartir un reel desde otra app. */
export interface SharedContent {
  title: string | null;
  text: string | null;
  url: string | null;
}
