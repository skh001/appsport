/*
  # Sample Workout Data

  ## Overview
  Adds sample workout exercises for a beginner's full-body program.

  ## Sample Data
  - Day 1: Upper Body (Chest, Back, Shoulders)
  - Day 2: Lower Body (Legs, Glutes)
  - Day 3: Full Body & Core

  Each exercise includes machine name, sets, reps, and muscle groups.
*/

INSERT INTO workout_exercises (day_number, day_name, muscle_group, exercise_name, machine_name, sets, reps, order_index, gif_url) VALUES
(1, 'Upper Body', 'Chest', 'Chest Press', 'Chest Press Machine', 3, '10-12', 1, ''),
(1, 'Upper Body', 'Back', 'Lat Pulldown', 'Lat Pulldown Machine', 3, '10-12', 2, ''),
(1, 'Upper Body', 'Shoulders', 'Shoulder Press', 'Shoulder Press Machine', 3, '10-12', 3, ''),
(1, 'Upper Body', 'Back', 'Seated Row', 'Cable Row Machine', 3, '12-15', 4, ''),
(1, 'Upper Body', 'Chest', 'Pec Fly', 'Pec Fly Machine', 3, '12-15', 5, ''),

(2, 'Lower Body', 'Legs', 'Leg Press', 'Leg Press Machine', 3, '12-15', 1, ''),
(2, 'Lower Body', 'Legs', 'Leg Extension', 'Leg Extension Machine', 3, '12-15', 2, ''),
(2, 'Lower Body', 'Legs', 'Leg Curl', 'Leg Curl Machine', 3, '12-15', 3, ''),
(2, 'Lower Body', 'Glutes', 'Hip Abduction', 'Hip Abductor Machine', 3, '15-20', 4, ''),
(2, 'Lower Body', 'Glutes', 'Hip Adduction', 'Hip Adductor Machine', 3, '15-20', 5, ''),
(2, 'Lower Body', 'Calves', 'Calf Raise', 'Calf Raise Machine', 3, '15-20', 6, ''),

(3, 'Full Body & Core', 'Back', 'Cable Lat Pulldown', 'Cable Machine', 3, '10-12', 1, ''),
(3, 'Full Body & Core', 'Chest', 'Cable Chest Fly', 'Cable Machine', 3, '12-15', 2, ''),
(3, 'Full Body & Core', 'Core', 'Ab Crunch', 'Ab Crunch Machine', 3, '15-20', 3, ''),
(3, 'Full Body & Core', 'Core', 'Torso Rotation', 'Torso Rotation Machine', 3, '12-15', 4, ''),
(3, 'Full Body & Core', 'Arms', 'Bicep Curl', 'Bicep Curl Machine', 3, '10-12', 5, ''),
(3, 'Full Body & Core', 'Arms', 'Tricep Extension', 'Tricep Extension Machine', 3, '10-12', 6, '')
ON CONFLICT DO NOTHING;

INSERT INTO music_playlists (name, description, youtube_embed_url, thumbnail_url, order_index) VALUES
('Workout Motivation Mix', 'High-energy tracks to power through your workout', 'https://www.youtube.com/embed/videoseries?list=PLx0sYbCqOb8TBPRdmBHs5Iftvv9TPboYG', '', 1),
('Hip Hop Workout', 'Best hip hop and rap songs for the gym', 'https://www.youtube.com/embed/videoseries?list=PLjF5_yNuNMb_EbTpJe3iVjQ1kKe3B-OZE', '', 2),
('Rock Workout Playlist', 'Rock classics to keep you motivated', 'https://www.youtube.com/embed/videoseries?list=PLDIoUOhQQPlXr63I_vwF9GD8sAKh77dWU', '', 3)
ON CONFLICT DO NOTHING;

INSERT INTO motivational_messages (message, is_visible) VALUES
('You are stronger than you think! Keep pushing forward! 💪', true),
('Every workout is progress. I''m so proud of you!', true),
('Remember: consistency beats perfection every single time!', true),
('You showed up today - that''s already a victory! 🎉', true),
('Trust the process. Results are coming!', true)
ON CONFLICT DO NOTHING;
