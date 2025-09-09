import React, { useState, useEffect } from "react";
import { Home, Search, Library, Plus, Heart, Music, Users, Radio, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { PlaylistDialog } from "@/components/playlists/playlist-dialog";
import { cn } from "@/lib/utils";

interface SidebarProps {
  className?: string;
}

interface Playlist {
  id: string;
  name: string;
  description: string | null;
}

export const Sidebar: React.FC<SidebarProps & { onSearch?: (query: string) => void }> = ({ className, onSearch }) => {
  const { user, signOut } = useAuth();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [playlistDialogOpen, setPlaylistDialogOpen] = useState(false);

  useEffect(() => {
    if (user) {
      fetchPlaylists();
    }
  }, [user]);

  const fetchPlaylists = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('playlists')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPlaylists(data || []);
    } catch (error) {
      console.error('Error fetching playlists:', error);
    }
  };

  const handleCreatePlaylist = () => {
    setPlaylistDialogOpen(true);
  };

  const handleSignOut = async () => {
    await signOut();
  };
  const handleSearchClick = () => {
    if (onSearch) {
      onSearch('');
    }
  };

  const mainNavItems = [
    { icon: Home, label: "Home", action: () => window.location.reload() },
    { icon: Search, label: "Search", action: handleSearchClick },
    { icon: Library, label: "Your Library", href: "/library" },
  ];

  const libraryItems = [
    { icon: Plus, label: "Create Playlist", action: handleCreatePlaylist },
    { icon: Heart, label: "Liked Songs", href: "/liked" },
  ];

  return (
    <div className={cn(
      "flex flex-col h-full bg-background border-r border-border w-64",
      className
    )}>
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-primary rounded-md flex items-center justify-center">
            <Music className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            SoundFlow
          </h1>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="px-4 py-4">
        <nav className="space-y-1">
          {mainNavItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-muted"
              onClick={item.action}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Button>
          ))}
        </nav>
      </div>

      {/* Library Section */}
      <div className="px-4 py-2">
        <div className="space-y-1">
          {libraryItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-muted"
              onClick={item.action}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Playlists */}
      <div className="flex-1 px-4 py-2 overflow-y-auto">
        {playlists.length > 0 && (
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-muted-foreground mb-2 px-2">
              Your Playlists
            </h3>
            {playlists.map((playlist) => (
              <Button
                key={playlist.id}
                variant="ghost"
                className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-muted text-sm"
              >
                <div className="w-4 h-4 bg-muted rounded-sm flex items-center justify-center">
                  <Music className="w-3 h-3" />
                </div>
                <span className="truncate">{playlist.name}</span>
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Section */}
      <div className="p-4 border-t border-border">
        {user ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {user.email}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start gap-2"
              onClick={handleSignOut}
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        ) : (
          <div className="bg-gradient-card rounded-lg p-4 space-y-3">
            <h3 className="font-semibold text-sm">Preview of SoundFlow</h3>
            <p className="text-xs text-muted-foreground">
              Sign up to get unlimited songs and podcasts with occasional ads. No credit card needed.
            </p>
            <Button variant="hero" className="w-full">
              Sign up free
            </Button>
          </div>
        )}
      </div>

      <PlaylistDialog
        open={playlistDialogOpen}
        onOpenChange={setPlaylistDialogOpen}
        onPlaylistCreated={fetchPlaylists}
      />
    </div>
  );
};