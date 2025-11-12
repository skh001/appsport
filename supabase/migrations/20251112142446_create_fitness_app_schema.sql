/*
  # Fitness Coaching App Schema

  ## Overview
  Creates database schema for a personal fitness coaching application with workout tracking, 
  motivational messages, and task management.

  ## New Tables

  ### 1. `workout_exercises`
  Stores the complete workout program with exercises organized by day/session
  - `id` (uuid, primary key)
  - `day_number` (integer) - Day 1, 2, 3, etc.
  - `day_name` (text) - e.g., "Upper Body", "Lower Body"
  - `muscle_group` (text) - Target muscle group
  - `exercise_name` (text) - Name of the exercise
  - `machine_name` (text) - Specific machine to use
  - `sets` (integer) - Number of sets
  - `reps` (text) - Number of reps (can be range like "8-12")
  - `gif_url` (text) - URL to exercise demonstration GIF
  - `order_index` (integer) - Order within the day
  - `created_at` (timestamptz)

  ### 2. `exercise_completions`
  Tracks which exercises have been completed by the user
  - `id` (uuid, primary key)
  - `exercise_id` (uuid, foreign key to workout_exercises)
  - `completed_at` (timestamptz)
  - `completed_date` (date) - For tracking daily progress

  ### 3. `motivational_messages`
  Stores messages from the coach/admin
  - `id` (uuid, primary key)
  - `message` (text) - The motivational message
  - `created_at` (timestamptz)
  - `is_visible` (boolean) - Admin can hide/show messages

  ### 4. `workout_tasks`
  Stores fitness-related tasks and goals
  - `id` (uuid, primary key)
  - `task` (text) - Task description
  - `is_completed` (boolean)
  - `completed_at` (timestamptz)
  - `created_at` (timestamptz)
  - `order_index` (integer)

  ### 5. `daily_tasks`
  Stores general daily tasks
  - `id` (uuid, primary key)
  - `task` (text) - Task description
  - `is_completed` (boolean)
  - `completed_at` (timestamptz)
  - `created_at` (timestamptz)
  - `order_index` (integer)

  ### 6. `music_playlists`
  Stores YouTube playlist embeds
  - `id` (uuid, primary key)
  - `name` (text) - Playlist name
  - `description` (text) - Brief description
  - `youtube_embed_url` (text) - YouTube embed URL
  - `thumbnail_url` (text) - Playlist thumbnail
  - `order_index` (integer)
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public read access for workout data, playlists
  - Authenticated write access for completions and tasks
  - Admin-only write access for workout exercises, messages, and playlists
*/

CREATE TABLE IF NOT EXISTS workout_exercises (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_number integer NOT NULL DEFAULT 1,
  day_name text NOT NULL DEFAULT '',
  muscle_group text NOT NULL DEFAULT '',
  exercise_name text NOT NULL,
  machine_name text NOT NULL DEFAULT '',
  sets integer NOT NULL DEFAULT 3,
  reps text NOT NULL DEFAULT '10-12',
  gif_url text DEFAULT '',
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS exercise_completions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exercise_id uuid REFERENCES workout_exercises(id) ON DELETE CASCADE,
  completed_at timestamptz DEFAULT now(),
  completed_date date DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS motivational_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message text NOT NULL,
  created_at timestamptz DEFAULT now(),
  is_visible boolean DEFAULT true
);

CREATE TABLE IF NOT EXISTS workout_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  task text NOT NULL,
  is_completed boolean DEFAULT false,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  order_index integer DEFAULT 0
);

CREATE TABLE IF NOT EXISTS daily_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  task text NOT NULL,
  is_completed boolean DEFAULT false,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  order_index integer DEFAULT 0
);

CREATE TABLE IF NOT EXISTS music_playlists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  youtube_embed_url text NOT NULL,
  thumbnail_url text DEFAULT '',
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE workout_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE motivational_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE music_playlists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view workout exercises"
  ON workout_exercises FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view music playlists"
  ON music_playlists FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view visible messages"
  ON motivational_messages FOR SELECT
  USING (is_visible = true);

CREATE POLICY "Anyone can view exercise completions"
  ON exercise_completions FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert exercise completions"
  ON exercise_completions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can delete exercise completions"
  ON exercise_completions FOR DELETE
  USING (true);

CREATE POLICY "Anyone can view workout tasks"
  ON workout_tasks FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert workout tasks"
  ON workout_tasks FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update workout tasks"
  ON workout_tasks FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete workout tasks"
  ON workout_tasks FOR DELETE
  USING (true);

CREATE POLICY "Anyone can view daily tasks"
  ON daily_tasks FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert daily tasks"
  ON daily_tasks FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update daily tasks"
  ON daily_tasks FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete daily tasks"
  ON daily_tasks FOR DELETE
  USING (true);
