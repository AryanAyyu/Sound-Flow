const SPOTIFY_CLIENT_ID = '74531032e47a4a35b0326081be86f5ca';
const SPOTIFY_BASE_URL = 'https://api.spotify.com/v1';

let accessToken: string | null = null;
let tokenExpiry: number = 0;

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

// Get Spotify access token using Client Credentials Flow
const getAccessToken = async (): Promise<string> => {
  if (accessToken && Date.now() < tokenExpiry) {
    return accessToken;
  }

  try {
    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `grant_type=client_credentials&client_id=${SPOTIFY_CLIENT_ID}&client_secret=YOUR_CLIENT_SECRET`,
    });

    if (!response.ok) {
      throw new Error('Failed to get Spotify access token');
    }

    const data = await response.json();
    accessToken = data.access_token;
    tokenExpiry = Date.now() + (data.expires_in * 1000) - 60000; // Subtract 1 minute for safety

    return accessToken;
  } catch (error) {
    console.error('Error getting Spotify access token:', error);
    throw error;
  }
};

export const searchSpotifyTracks = async (
  query: string,
  limit: number = 20,
  offset: number = 0
): Promise<SearchResult> => {
  try {
    const token = await getAccessToken();
    
    const searchParams = new URLSearchParams({
      q: query,
      type: 'track',
      limit: limit.toString(),
      offset: offset.toString(),
      market: 'US',
    });

    const response = await fetch(
      `${SPOTIFY_BASE_URL}/search?${searchParams}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to search Spotify tracks');
    }

    const data = await response.json();
    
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
    const token = await getAccessToken();
    
    const response = await fetch(
      `${SPOTIFY_BASE_URL}/browse/featured-playlists?limit=6`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to get featured playlists');
    }

    const data = await response.json();
    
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
    const token = await getAccessToken();
    
    const response = await fetch(
      `${SPOTIFY_BASE_URL}/browse/new-releases?limit=20`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to get new releases');
    }

    const data = await response.json();
    
    // Extract tracks from albums
    const tracks: SpotifyTrack[] = [];
    for (const album of data.albums.items.slice(0, 10)) {
      const albumResponse = await fetch(
        `${SPOTIFY_BASE_URL}/albums/${album.id}/tracks?limit=1`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }
      );
      
      if (albumResponse.ok) {
        const albumData = await albumResponse.json();
        if (albumData.items.length > 0) {
          const track = albumData.items[0];
          tracks.push({
            ...track,
            album: album,
          });
        }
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
    const token = await getAccessToken();
    
    const response = await fetch(
      `${SPOTIFY_BASE_URL}/playlists/${playlistId}/tracks?limit=20`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to get playlist tracks');
    }

    const data = await response.json();
    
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