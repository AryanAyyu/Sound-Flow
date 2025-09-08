import React from "react";
import { Home, Search, Library, Plus, Heart, Music, Users, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  const mainNavItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Search, label: "Search", href: "/search" },
    { icon: Library, label: "Your Library", href: "/library" },
  ];

  const libraryItems = [
    { icon: Plus, label: "Create Playlist", action: true },
    { icon: Heart, label: "Liked Songs", href: "/liked" },
    { icon: Music, label: "Your Episodes", href: "/episodes" },
  ];

  const playlists = [
    "My Playlist #1",
    "Chill Vibes",
    "Workout Hits",
    "Jazz Classics",
    "Indie Rock",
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
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Playlists */}
      <div className="flex-1 px-4 py-2 overflow-y-auto">
        <div className="space-y-1">
          {playlists.map((playlist, index) => (
            <Button
              key={index}
              variant="ghost"
              className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-muted text-sm"
            >
              <div className="w-4 h-4 bg-muted rounded-sm flex items-center justify-center">
                <Music className="w-3 h-3" />
              </div>
              <span className="truncate">{playlist}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-4 border-t border-border">
        <div className="bg-gradient-card rounded-lg p-4 space-y-3">
          <h3 className="font-semibold text-sm">Preview of SoundFlow</h3>
          <p className="text-xs text-muted-foreground">
            Sign up to get unlimited songs and podcasts with occasional ads. No credit card needed.
          </p>
          <Button variant="hero" className="w-full">
            Sign up free
          </Button>
        </div>
      </div>
    </div>
  );
};