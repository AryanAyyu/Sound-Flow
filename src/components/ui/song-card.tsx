import React from "react";
import { Play, Pause, Heart, MoreHorizontal } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  artwork: string;
  duration: number;
}

interface SongCardProps {
  song: Song;
  isPlaying?: boolean;
  isLiked?: boolean;
  onPlay?: () => void;
  onLike?: () => void;
  onAddToPlaylist?: () => void;
  className?: string;
}

export const SongCard: React.FC<SongCardProps> = ({
  song,
  isPlaying = false,
  isLiked = false,
  onPlay,
  onLike,
  onAddToPlaylist,
  className,
}) => {
  const formatDuration = (duration: number) => {
    const minutes = Math.floor(duration / 60);
    const seconds = Math.floor(duration % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={cn(
      "group bg-card rounded-lg p-4 transition-all duration-300 hover:bg-muted/50 hover:shadow-card border border-border/50",
      className
    )}>
      <div className="relative aspect-square mb-4 overflow-hidden rounded-md">
        <img
          src={song.artwork}
          alt={song.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button
            variant="player"
            size="sm"
            className="w-12 h-12 rounded-full shadow-glow"
            onClick={onPlay}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6 ml-0.5" />
            )}
          </Button>
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
          {song.title}
        </h3>
        <p className="text-sm text-muted-foreground truncate">
          {song.artist}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {formatDuration(song.duration)}
          </span>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-primary h-8 w-8 p-0"
              onClick={onLike}
            >
              <Heart className={cn("w-4 h-4", isLiked && "fill-primary text-primary")} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-primary h-8 w-8 p-0"
              onClick={onAddToPlaylist}
              title="Add to playlist"
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};