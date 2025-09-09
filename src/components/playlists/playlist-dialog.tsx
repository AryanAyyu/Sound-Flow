import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/auth-context';
import { SpotifyTrack } from '@/services/spotify-api';
import { Loader2, Plus } from 'lucide-react';

interface Playlist {
  id: string;
  name: string;
  description: string | null;
  is_public: boolean;
}

interface PlaylistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  track?: SpotifyTrack;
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
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [newPlaylistDescription, setNewPlaylistDescription] = useState('');

  useEffect(() => {
    if (open && user) {
      fetchPlaylists();
    }
  }, [open, user]);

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
      toast({
        title: 'Error',
        description: 'Failed to load playlists',
        variant: 'destructive',
      });
    }
  };

  const createPlaylist = async () => {
    if (!user || !newPlaylistName.trim()) return;

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('playlists')
        .insert({
          user_id: user.id,
          name: newPlaylistName.trim(),
          description: newPlaylistDescription.trim() || null,
          is_public: false,
        })
        .select()
        .single();

      if (error) throw error;

      setPlaylists(prev => [data, ...prev]);
      setNewPlaylistName('');
      setNewPlaylistDescription('');
      setShowCreateForm(false);

      // Notify parent component to refresh
      onPlaylistCreated?.();

      toast({
        title: 'Success',
        description: 'Playlist created successfully',
      });

      // If we have a track, add it to the new playlist
      if (track) {
        addTrackToPlaylist(data.id);
      }
    } catch (error) {
      console.error('Error creating playlist:', error);
      toast({
        title: 'Error',
        description: 'Failed to create playlist',
        variant: 'destructive',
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
        .single();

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
          thumbnail: track.album.images[0]?.url || '',
          duration: Math.floor(track.duration_ms / 1000).toString(),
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

        <div className="space-y-4">
          {!showCreateForm ? (
            <>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {playlists.map((playlist) => (
                  <Button
                    key={playlist.id}
                    variant="ghost"
                    className="w-full justify-start h-auto p-3"
                    onClick={() => track && addTrackToPlaylist(playlist.id)}
                    disabled={loading}
                  >
                    <div className="text-left">
                      <div className="font-medium">{playlist.name}</div>
                      {playlist.description && (
                        <div className="text-sm text-muted-foreground">
                          {playlist.description}
                        </div>
                      )}
                    </div>
                  </Button>
                ))}
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => setShowCreateForm(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create New Playlist
              </Button>
            </>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="playlist-name">Playlist Name</Label>
                <Input
                  id="playlist-name"
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  placeholder="Enter playlist name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="playlist-description">Description (Optional)</Label>
                <Textarea
                  id="playlist-description"
                  value={newPlaylistDescription}
                  onChange={(e) => setNewPlaylistDescription(e.target.value)}
                  placeholder="Enter playlist description"
                  rows={3}
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={createPlaylist}
                  disabled={loading || !newPlaylistName.trim()}
                  className="flex-1"
                >
                  {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Create Playlist
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCreateForm(false)}
                  disabled={loading}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};