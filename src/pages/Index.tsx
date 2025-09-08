import React, { useState } from "react";
import { Sidebar } from "@/components/navigation/sidebar";
import { HeroSection } from "@/components/sections/hero-section";
import { FeaturedSection } from "@/components/sections/featured-section";
import { MusicPlayer } from "@/components/ui/music-player";
import { Button } from "@/components/ui/button";
import { Search, Bell, User } from "lucide-react";

const Index = () => {
  const [currentTrack, setCurrentTrack] = useState({
    id: "1",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    artwork: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop&crop=center",
    duration: 200,
    src: "", // Would be actual audio file URL
  });
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="rounded-full">
              ←
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full">
              →
            </Button>
          </div>

          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="What do you want to listen to?"
                className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="rounded-full w-9 h-9 p-0">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full w-9 h-9 p-0">
              <User className="w-4 h-4" />
            </Button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-6 pb-24">
          <HeroSection />
          <FeaturedSection />
        </main>
      </div>

      {/* Music Player */}
      <MusicPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onNext={() => console.log("Next track")}
        onPrevious={() => console.log("Previous track")}
      />
    </div>
  );
};

export default Index;
