import { useState, useEffect } from 'react';
import { Music, Play } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { MusicPlaylist } from '../types';

export default function MusicPlaylists() {
  const [playlists, setPlaylists] = useState<MusicPlaylist[]>([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPlaylists();
  }, []);

  const loadPlaylists = async () => {
    try {
      const { data } = await supabase
        .from('music_playlists')
        .select('*')
        .order('order_index', { ascending: true });

      if (data) setPlaylists(data);
    } catch (error) {
      console.error('Error loading playlists:', error);
    } finally {
      setLoading(false);
    }
  };

  const getYouTubeEmbedId = (url: string) => {
    const match = url.match(
      /(?:youtube\.com\/(?:embed\/|watch\?v=|playlist\?list=)|youtu\.be\/)([a-zA-Z0-9_-]+)/
    );
    return match ? match[1] : null;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen pb-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading playlists...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-24 px-4 pt-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full mb-4">
            <Music className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Workout Playlists</h1>
          <p className="text-gray-600">Fuel your workout with amazing music!</p>
        </div>

        {selectedPlaylist ? (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={selectedPlaylist}
                title="YouTube Playlist"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <div className="p-4">
              <button
                onClick={() => setSelectedPlaylist(null)}
                className="w-full bg-gray-500 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
              >
                Back to Playlists
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {playlists.map((playlist) => (
              <button
                key={playlist.id}
                onClick={() => setSelectedPlaylist(playlist.youtube_embed_url)}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transform hover:scale-105 transition-all text-left"
              >
                <div className="relative aspect-video bg-gradient-to-br from-pink-400 to-orange-400">
                  {playlist.thumbnail_url ? (
                    <img
                      src={playlist.thumbnail_url}
                      alt={playlist.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <Music className="text-white opacity-50" size={64} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Play className="text-white" size={48} />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-800 mb-1">
                    {playlist.name}
                  </h3>
                  {playlist.description && (
                    <p className="text-sm text-gray-600">{playlist.description}</p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {playlists.length === 0 && (
          <div className="text-center py-12">
            <Music className="mx-auto text-gray-400 mb-4" size={64} />
            <p className="text-gray-500 text-lg">
              No playlists yet. Your coach will add some soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
