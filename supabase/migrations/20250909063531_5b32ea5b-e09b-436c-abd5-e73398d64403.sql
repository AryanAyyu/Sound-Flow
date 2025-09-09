-- Update playlist_songs table to support Spotify tracks
ALTER TABLE public.playlist_songs 
DROP COLUMN youtube_id,
ADD COLUMN song_id TEXT NOT NULL;

-- Add index for better performance
CREATE INDEX idx_playlist_songs_song_id ON public.playlist_songs(song_id);

-- Update the table to use song_id instead of youtube_id
COMMENT ON COLUMN public.playlist_songs.song_id IS 'Spotify track ID';