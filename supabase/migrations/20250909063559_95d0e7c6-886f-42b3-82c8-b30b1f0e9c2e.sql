-- First, rename youtube_id to song_id for better clarity
ALTER TABLE public.playlist_songs RENAME COLUMN youtube_id TO song_id;

-- Update the types table will be regenerated automatically