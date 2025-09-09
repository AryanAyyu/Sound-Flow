import { supabase } from '@/integrations/supabase/client';

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: Array<{ name: string }>;
  album: {
    name: string;
    images: Array<{ url: string; width: number; height: number }>;
  };
  duration_ms: number;
  preview_url: string | null;
  external_urls: {
    spotify: string;
  };
}

export interface SearchResult {
  tracks: SpotifyTrack[];
  nextPageToken?: string;
}

// Call Supabase Edge Function for Spotify API
const callSpotifyAPI = async (action: string, params: any = {}) => {
  const { data, error } = await supabase.functions.invoke('spotify-api', {
    body: { action, ...params }
  });

  if (error) {
    console.error('Spotify API error:', error);
    throw error;
  }

  return data;
};

export const searchSpotifyTracks = async (
  query: string,
  limit: number = 20,
  offset: number = 0
): Promise<SearchResult> => {
  try {
    const data = await callSpotifyAPI('search', { query, limit, offset });
    
    return {
      tracks: data.tracks.items,
    };
  } catch (error) {
    console.error('Error searching Spotify tracks:', error);
    throw error;
  }
};

export const getFeaturedPlaylists = async (): Promise<SpotifyTrack[]> => {
  try {
    const data = await callSpotifyAPI('featured-playlists');
    
    // Get tracks from the first playlist
    if (data.playlists.items.length > 0) {
      const playlistId = data.playlists.items[0].id;
      return getPlaylistTracks(playlistId);
    }
    
    return [];
  } catch (error) {
    console.error('Error getting featured playlists:', error);
    // Return popular tracks as fallback
    return getNewReleases();
  }
};

export const getNewReleases = async (): Promise<SpotifyTrack[]> => {
  try {
    const data = await callSpotifyAPI('new-releases');
    
    // Extract tracks from albums
    const tracks: SpotifyTrack[] = [];
    for (const album of data.albums.items.slice(0, 10)) {
      const albumTracksData = await callSpotifyAPI('album-tracks', { query: album.id });
      
      if (albumTracksData.items.length > 0) {
        const track = albumTracksData.items[0];
        tracks.push({
          ...track,
          album: album,
        });
      }
    }
    
    return tracks;
  } catch (error) {
    console.error('Error getting new releases:', error);
    return [];
  }
};

export const getPlaylistTracks = async (playlistId: string): Promise<SpotifyTrack[]> => {
  try {
    const data = await callSpotifyAPI('playlist-tracks', { query: playlistId });
    
    return data.items.map((item: any) => item.track).filter((track: any) => track);
  } catch (error) {
    console.error('Error getting playlist tracks:', error);
    return [];
  }
};

export const formatDuration = (durationMs: number): string => {
  const minutes = Math.floor(durationMs / 60000);
  const seconds = Math.floor((durationMs % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export const getSpotifyEmbedUrl = (trackId: string): string => {
  return `https://open.spotify.com/embed/track/${trackId}`;
};

export const getSpotifyWebUrl = (trackId: string): string => {
  return `https://open.spotify.com/track/${trackId}`;
};