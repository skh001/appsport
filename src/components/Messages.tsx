import { useState, useEffect } from 'react';
import { Heart, Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { MotivationalMessage } from '../types';

export default function Messages() {
  const [messages, setMessages] = useState<MotivationalMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [adminMode, setAdminMode] = useState(false);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const { data } = await supabase
        .from('motivational_messages')
        .select('*')
        .eq('is_visible', true)
        .order('created_at', { ascending: false });

      if (data) setMessages(data);
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAllMessages = async () => {
    try {
      const { data } = await supabase
        .from('motivational_messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setMessages(data);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const addMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      const { data } = await supabase
        .from('motivational_messages')
        .insert({ message: newMessage.trim(), is_visible: true })
        .select()
        .single();

      if (data) {
        setMessages([data, ...messages]);
        setNewMessage('');
      }
    } catch (error) {
      console.error('Error adding message:', error);
    }
  };

  const toggleVisibility = async (id: string, currentVisibility: boolean) => {
    try {
      await supabase
        .from('motivational_messages')
        .update({ is_visible: !currentVisibility })
        .eq('id', id);

      setMessages(
        messages.map((msg) =>
          msg.id === id ? { ...msg, is_visible: !currentVisibility } : msg
        )
      );
    } catch (error) {
      console.error('Error toggling visibility:', error);
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Delete this message?')) return;

    try {
      await supabase.from('motivational_messages').delete().eq('id', id);
      setMessages(messages.filter((msg) => msg.id !== id));
    } catch (error) {
      console.error('Error deleting message:', error);
    }
  };

  const toggleAdminMode = () => {
    const newMode = !adminMode;
    setAdminMode(newMode);
    if (newMode) {
      loadAllMessages();
    } else {
      loadMessages();
    }
  };

  const colors = [
    'from-pink-400 to-pink-500',
    'from-purple-400 to-purple-500',
    'from-blue-400 to-blue-500',
    'from-green-400 to-green-500',
    'from-yellow-400 to-yellow-500',
    'from-orange-400 to-orange-500',
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen pb-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 pb-24 px-4 pt-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-full mb-4">
            <Heart className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Messages from Your Coach</h1>
          <p className="text-gray-600">You've got this! Keep pushing forward!</p>
        </div>

        <div className="mb-6 flex justify-center">
          <button
            onClick={toggleAdminMode}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              adminMode
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {adminMode ? 'Exit Admin Mode' : 'Admin Mode'}
          </button>
        </div>

        {adminMode && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="font-bold text-lg mb-4">Add New Message</h3>
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Write a motivational message..."
              className="w-full border-2 border-gray-300 rounded-lg p-3 mb-3 focus:border-pink-500 focus:outline-none resize-none"
              rows={3}
            />
            <button
              onClick={addMessage}
              className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white font-medium py-3 px-6 rounded-lg hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
            >
              <Plus size={20} />
              Add Message
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {messages.map((message, index) => {
            const colorClass = colors[index % colors.length];

            return (
              <div
                key={message.id}
                className={`bg-gradient-to-br ${colorClass} text-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all ${
                  !message.is_visible && adminMode ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <Heart className="flex-shrink-0" size={24} />
                  {adminMode && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleVisibility(message.id, message.is_visible)}
                        className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg transition-colors"
                      >
                        {message.is_visible ? <Eye size={16} /> : <EyeOff size={16} />}
                      </button>
                      <button
                        onClick={() => deleteMessage(message.id)}
                        className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </div>
                <p className="text-lg leading-relaxed font-medium">{message.message}</p>
                <p className="text-sm opacity-75 mt-3">
                  {new Date(message.created_at).toLocaleDateString()}
                </p>
              </div>
            );
          })}
        </div>

        {messages.length === 0 && (
          <div className="text-center py-12">
            <Heart className="mx-auto text-gray-400 mb-4" size={64} />
            <p className="text-gray-500 text-lg">
              {adminMode
                ? 'No messages yet. Add your first one above!'
                : "No messages yet. Your coach will send you some love soon!"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
