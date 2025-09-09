import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Music } from "lucide-react";
import { SpotifyTrack } from '@/services/spotify-api';
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";

interface Playlist {
  id: string;
  name: string;
  description: string | null;
  cover_image_url: string | null;
}

interface PlaylistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  track?: SpotifyTrack | null;
  onPlaylistCreated?: () => void;
}

export const PlaylistDialog: React.FC<PlaylistDialogProps> = ({
  open,
  onOpenChange,
  track,
  onPlaylistCreated,
}) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && user) {
      fetchUserPlaylists();
    }
  }, [open, user]);

  const fetchUserPlaylists = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from("playlists")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPlaylists(data || []);
    } catch (error) {
      console.error("Error fetching playlists:", error);
    }
  };

  const createNewPlaylist = async () => {
    if (!user || !newPlaylistName.trim()) return;

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("playlists")
        .insert({
          name: newPlaylistName.trim(),
          user_id: user.id,
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Success",
        description: "Playlist created successfully!",
      });

      setNewPlaylistName("");
      setPlaylists([data, ...playlists]);
      
      // If we have a track, add it to the new playlist
      if (track) {
        await addTrackToPlaylist(data.id);
      }

      onPlaylistCreated?.();
    } catch (error) {
      console.error("Error creating playlist:", error);
      toast({
        title: "Error",
        description: "Failed to create playlist",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const addTrackToPlaylist = async (playlistId: string) => {
    if (!track || !user) return;

    setLoading(true);
    try {
      // Check if track already exists in playlist
      const { data: existing } = await supabase
        .from('playlist_songs')
        .select('id')
        .eq('playlist_id', playlistId)
        .eq('song_id', track.id)
        .maybeSingle();

      if (existing) {
        toast({
          title: 'Info',
          description: 'Song is already in this playlist',
        });
        return;
      }

      const { error } = await supabase
        .from('playlist_songs')
        .insert({
          playlist_id: playlistId,
          song_id: track.id,
          title: track.name,
          artist: track.artists.map(a => a.name).join(', '),
          thumbnail_url: track.album.images[0]?.url || '',
          duration: Math.floor(track.duration_ms / 1000),
        });

      if (error) throw error;

      toast({
        title: 'Success',
        description: 'Song added to playlist',
      });

      onOpenChange(false);
    } catch (error) {
      console.error('Error adding track to playlist:', error);
      toast({
        title: 'Error',
        description: 'Failed to add song to playlist',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {track ? `Add "${track.name}" to playlist` : 'Select Playlist'}
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="existing" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="existing">Existing Playlists</TabsTrigger>
            <TabsTrigger value="new">Create New</TabsTrigger>
          </TabsList>

          <TabsContent value="existing" className="space-y-4 mt-4">
            {playlists.length === 0 ? (
              <div className="text-center py-8">
                <Music className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">
                  No playlists yet. Create your first playlist!
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {playlists.map((playlist) => (
                  <Card
                    key={playlist.id}
                    className="cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={() => track && addTrackToPlaylist(playlist.id)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{playlist.name}</h4>
                          {playlist.description && (
                            <p className="text-sm text-muted-foreground">
                              {playlist.description}
                            </p>
                          )}
                        </div>
                        <Plus className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="new" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="playlist-name">Playlist Name</Label>
              <Input
                id="playlist-name"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                placeholder="Enter playlist name..."
                onKeyPress={(e) => e.key === 'Enter' && createNewPlaylist()}
              />
            </div>
            <Button
              onClick={createNewPlaylist}
              disabled={!newPlaylistName.trim() || loading}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Playlist
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};