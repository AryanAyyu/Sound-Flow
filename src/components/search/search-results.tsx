import React from 'react';
import { YouTubeVideo } from '@/services/youtube-api';
import { Button } from '@/components/ui/button';
import { Play, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchResultsProps {
  videos: YouTubeVideo[];
  loading: boolean;
  onPlayVideo: (video: YouTubeVideo) => void;
  onAddToPlaylist: (video: YouTubeVideo) => void;
  className?: string;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  videos,
  loading,
  onPlayVideo,
  onAddToPlaylist,
  className,
}) => {
  if (loading) {
    return (
      <div className={cn("space-y-4", className)}>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 bg-card rounded-lg animate-pulse">
            <div className="w-20 h-20 bg-muted rounded-md" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="h-3 bg-muted rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className={cn("text-center py-12", className)}>
        <p className="text-muted-foreground">No results found. Try a different search term.</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      {videos.map((video) => (
        <div
          key={video.id}
          className="flex items-center gap-4 p-4 bg-card rounded-lg hover:bg-muted/50 transition-colors group"
        >
          <div className="relative">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-20 h-20 object-cover rounded-md"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-md flex items-center justify-center">
              <Button
                variant="ghost"
                size="sm"
                className="text-white p-2 h-auto"
                onClick={() => onPlayVideo(video)}
              >
                <Play className="w-5 h-5" />
              </Button>
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
              {video.title}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {video.channelTitle}
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
              <span>{video.duration}</span>
              {video.viewCount && (
                <>
                  <span>•</span>
                  <span>{parseInt(video.viewCount).toLocaleString()} views</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-primary"
              onClick={() => onPlayVideo(video)}
            >
              <Play className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-primary"
              onClick={() => onAddToPlaylist(video)}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};