import React, { useState, useEffect } from "react";
import { SongCard } from "@/components/ui/song-card";
import { getFeaturedPlaylists, getNewReleases, SpotifyTrack } from "@/services/spotify-api";

interface FeaturedSectionProps {
  onPlayTrack?: (track: SpotifyTrack) => void;
  onAddToPlaylist?: (track: SpotifyTrack) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({ onPlayTrack, onAddToPlaylist }) => {
  const [featuredSongs, setFeaturedSongs] = useState<SpotifyTrack[]>([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState<SpotifyTrack[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSpotifyData = async () => {
      try {
        const [featured, newReleases] = await Promise.all([
          getFeaturedPlaylists(),
          getNewReleases()
        ]);
        
        setFeaturedSongs(featured.slice(0, 6));
        setRecentlyPlayed(newReleases.slice(0, 4));
      } catch (error) {
        console.error('Error loading Spotify data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSpotifyData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Featured This Week</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-muted rounded-lg mb-3"></div>
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-3 bg-muted rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }


  return (
    <div className="space-y-8">
      {/* Featured This Week */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">
            Featured This Week
          </h2>
          <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Show all
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featuredSongs.map((track) => (
            <SongCard
              key={track.id}
              song={{
                id: track.id,
                title: track.name,
                artist: track.artists[0]?.name || 'Unknown Artist',
                album: track.album.name,
                artwork: track.album.images[0]?.url || '',
                duration: Math.floor(track.duration_ms / 1000),
              }}
              onPlay={() => onPlayTrack?.(track)}
              onAddToPlaylist={() => onAddToPlaylist?.(track)}
            />
          ))}
        </div>
      </section>

      {/* Recently Played */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">
            Recently Played
          </h2>
          <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Show all
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {recentlyPlayed.map((track) => (
            <SongCard
              key={track.id}
              song={{
                id: track.id,
                title: track.name,
                artist: track.artists[0]?.name || 'Unknown Artist',
                album: track.album.name,
                artwork: track.album.images[0]?.url || '',
                duration: Math.floor(track.duration_ms / 1000),
              }}
              onPlay={() => onPlayTrack?.(track)}
              onAddToPlaylist={() => onAddToPlaylist?.(track)}
            />
          ))}
        </div>
      </section>

      {/* Quick Playlists */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">
            Made For You
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              id: "playlist-1",
              title: "Discover Weekly",
              description: "Your weekly mixtape of fresh music",
              artwork: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop&crop=center",
            },
            {
              id: "playlist-2", 
              title: "Release Radar",
              description: "Catch all the latest music from artists you follow",
              artwork: "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=300&h=300&fit=crop&crop=center",
            },
            {
              id: "playlist-3",
              title: "Daily Mix 1",
              description: "Made for you • Updated daily",
              artwork: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop&crop=center",
            },
          ].map((playlist) => (
            <div key={playlist.id} className="group bg-card rounded-lg p-4 hover:bg-muted/50 transition-all duration-300 cursor-pointer border border-border/50">
              <div className="aspect-square mb-4 overflow-hidden rounded-md">
                <img
                  src={playlist.artwork}
                  alt={playlist.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{playlist.title}</h3>
              <p className="text-sm text-muted-foreground">{playlist.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};