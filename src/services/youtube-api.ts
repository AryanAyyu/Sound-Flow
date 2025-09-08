const YOUTUBE_API_KEY = 'AIzaSyAOw1hZacNyaitrTpqh6Ih5dj4vhb3iazk';
const YOUTUBE_API_BASE_URL = 'https://www.googleapis.com/youtube/v3';

export interface YouTubeVideo {
  id: string;
  title: string;
  channelTitle: string;
  thumbnail: string;
  duration: string;
  viewCount?: string;
  publishedAt: string;
}

export interface SearchResult {
  videos: YouTubeVideo[];
  nextPageToken?: string;
}

// Convert ISO 8601 duration to seconds
const parseDuration = (duration: string): number => {
  const regex = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/;
  const match = duration.match(regex);
  
  if (!match) return 0;
  
  const hours = parseInt(match[1] || '0');
  const minutes = parseInt(match[2] || '0');
  const seconds = parseInt(match[3] || '0');
  
  return hours * 3600 + minutes * 60 + seconds;
};

export const searchYouTubeVideos = async (
  query: string,
  maxResults: number = 20,
  pageToken?: string
): Promise<SearchResult> => {
  try {
    // Search for videos
    const searchParams = new URLSearchParams({
      part: 'snippet',
      q: `${query} official music video`,
      type: 'video',
      maxResults: maxResults.toString(),
      key: YOUTUBE_API_KEY,
      videoEmbeddable: 'true',
      videoCategoryId: '10', // Music category
    });

    if (pageToken) {
      searchParams.append('pageToken', pageToken);
    }

    const searchResponse = await fetch(
      `${YOUTUBE_API_BASE_URL}/search?${searchParams}`
    );

    if (!searchResponse.ok) {
      throw new Error('Failed to search YouTube videos');
    }

    const searchData = await searchResponse.json();
    const videoIds = searchData.items.map((item: any) => item.id.videoId);

    // Get video details (duration, view count, etc.)
    const detailsParams = new URLSearchParams({
      part: 'contentDetails,statistics',
      id: videoIds.join(','),
      key: YOUTUBE_API_KEY,
    });

    const detailsResponse = await fetch(
      `${YOUTUBE_API_BASE_URL}/videos?${detailsParams}`
    );

    if (!detailsResponse.ok) {
      throw new Error('Failed to get video details');
    }

    const detailsData = await detailsResponse.json();

    // Combine search results with details
    const videos: YouTubeVideo[] = searchData.items.map((item: any) => {
      const details = detailsData.items.find((d: any) => d.id === item.id.videoId);
      const durationSeconds = details ? parseDuration(details.contentDetails.duration) : 0;

      return {
        id: item.id.videoId,
        title: item.snippet.title,
        channelTitle: item.snippet.channelTitle,
        thumbnail: item.snippet.thumbnails.medium?.url || item.snippet.thumbnails.default.url,
        duration: formatDuration(durationSeconds),
        viewCount: details?.statistics?.viewCount,
        publishedAt: item.snippet.publishedAt,
      };
    });

    return {
      videos,
      nextPageToken: searchData.nextPageToken,
    };
  } catch (error) {
    console.error('Error searching YouTube videos:', error);
    throw error;
  }
};

export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const getYouTubeEmbedUrl = (videoId: string): string => {
  return `https://www.youtube.com/embed/${videoId}?enablejsapi=1&origin=${window.location.origin}`;
};

export const getYouTubeWatchUrl = (videoId: string): string => {
  return `https://www.youtube.com/watch?v=${videoId}`;
};