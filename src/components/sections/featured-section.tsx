import React from "react";
import { SongCard } from "@/components/ui/song-card";

export const FeaturedSection: React.FC = () => {
  // Mock data for demonstration
  const featuredSongs = [
    {
      id: "1",
      title: "Blinding Lights",
      artist: "The Weeknd",
      album: "After Hours",
      artwork: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop&crop=center",
      duration: 200,
    },
    {
      id: "2", 
      title: "Shape of You",
      artist: "Ed Sheeran",
      album: "÷ (Divide)",
      artwork: "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=300&h=300&fit=crop&crop=center",
      duration: 233,
    },
    {
      id: "3",
      title: "Someone You Loved",
      artist: "Lewis Capaldi",
      album: "Divinely Uninspired",
      artwork: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop&crop=center",
      duration: 182,
    },
    {
      id: "4",
      title: "Watermelon Sugar",
      artist: "Harry Styles",
      album: "Fine Line",
      artwork: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop&crop=center",
      duration: 174,
    },
    {
      id: "5",
      title: "Bad Guy",
      artist: "Billie Eilish",
      album: "When We All Fall Asleep",
      artwork: "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=300&h=300&fit=crop&crop=center",
      duration: 194,
    },
    {
      id: "6",
      title: "Circles",
      artist: "Post Malone",
      album: "Hollywood's Bleeding",
      artwork: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop&crop=center",
      duration: 215,
    },
  ];

  const recentlyPlayed = [
    {
      id: "7",
      title: "Anti-Hero",
      artist: "Taylor Swift",
      album: "Midnights",
      artwork: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop&crop=center",
      duration: 200,
    },
    {
      id: "8",
      title: "As It Was",
      artist: "Harry Styles", 
      album: "Harry's House",
      artwork: "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=300&h=300&fit=crop&crop=center",
      duration: 167,
    },
    {
      id: "9",
      title: "Heat Waves",
      artist: "Glass Animals",
      album: "Dreamland",
      artwork: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop&crop=center",
      duration: 238,
    },
    {
      id: "10",
      title: "Good 4 U",
      artist: "Olivia Rodrigo",
      album: "Sour",
      artwork: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop&crop=center",
      duration: 178,
    },
  ];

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
          {featuredSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={() => console.log(`Playing ${song.title}`)}
              onLike={() => console.log(`Liked ${song.title}`)}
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
          {recentlyPlayed.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={() => console.log(`Playing ${song.title}`)}
              onLike={() => console.log(`Liked ${song.title}`)}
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