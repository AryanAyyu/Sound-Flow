import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { Sidebar } from "@/components/navigation/sidebar";
import { HeroSection } from "@/components/sections/hero-section";
import { FeaturedSection } from "@/components/sections/featured-section";
import { MusicPlayer } from "@/components/ui/music-player";
import { SearchResults } from "@/components/search/search-results";
import { PlaylistDialog } from "@/components/playlists/playlist-dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { searchYouTubeVideos, YouTubeVideo } from "@/services/youtube-api";
import { useToast } from "@/hooks/use-toast";
import { Search, Bell, User, Loader2 } from "lucide-react";

const Index = () => {
  const { user, loading, signOut } = useAuth();
  const { toast } = useToast();
  
  const [currentTrack, setCurrentTrack] = useState<YouTubeVideo | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<YouTubeVideo[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [playlistDialogOpen, setPlaylistDialogOpen] = useState(false);
  const [selectedVideoForPlaylist, setSelectedVideoForPlaylist] = useState<YouTubeVideo | null>(null);

  // Redirect to auth if not authenticated
  if (!loading && !user) {
    return <Navigate to="/auth" replace />;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setShowSearch(false);
      setSearchResults([]);
      return;
    }

    setSearchLoading(true);
    setShowSearch(true);
    
    try {
      const result = await searchYouTubeVideos(query);
      setSearchResults(result.videos);
    } catch (error) {
      console.error('Search error:', error);
      toast({
        title: 'Search Error',
        description: 'Failed to search for music. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setSearchLoading(false);
    }
  };

  const handlePlayVideo = (video: YouTubeVideo) => {
    setCurrentTrack(video);
    setIsPlaying(true);
    setShowSearch(false);
  };

  const handleAddToPlaylist = (video: YouTubeVideo) => {
    setSelectedVideoForPlaylist(video);
    setPlaylistDialogOpen(true);
  };

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: 'Signed out',
      description: 'You have been signed out successfully.',
    });
  };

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
                placeholder="Search for music..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
                className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="rounded-full w-9 h-9 p-0">
              <Bell className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="rounded-full w-9 h-9 p-0"
              onClick={handleSignOut}
              title="Sign out"
            >
              <User className="w-4 h-4" />
            </Button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-6 pb-24">
          {showSearch ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Search Results</h2>
                <Button variant="outline" onClick={() => setShowSearch(false)}>
                  Show Home
                </Button>
              </div>
              <SearchResults
                videos={searchResults}
                loading={searchLoading}
                onPlayVideo={handlePlayVideo}
                onAddToPlaylist={handleAddToPlaylist}
              />
            </div>
          ) : (
            <>
              <HeroSection />
              <FeaturedSection />
            </>
          )}
        </main>
      </div>

      {/* Music Player */}
      {currentTrack && (
        <MusicPlayer
          currentTrack={{
            id: currentTrack.id,
            title: currentTrack.title,
            artist: currentTrack.channelTitle,
            album: '',
            artwork: currentTrack.thumbnail,
            duration: parseInt(currentTrack.duration.replace(':', '')) * 60,
            src: `https://www.youtube.com/embed/${currentTrack.id}?autoplay=1`,
          }}
          isPlaying={isPlaying}
          onPlayPause={() => setIsPlaying(!isPlaying)}
          onNext={() => console.log("Next track")}
          onPrevious={() => console.log("Previous track")}
        />
      )}

      {/* Playlist Dialog */}
      <PlaylistDialog
        open={playlistDialogOpen}
        onOpenChange={setPlaylistDialogOpen}
        video={selectedVideoForPlaylist}
        onPlaylistCreated={() => {
          // This will be handled by the search component
        }}
      />
    </div>
  );
};

export default Index;
