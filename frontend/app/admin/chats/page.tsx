'use client';

import { useState, useEffect } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import toast from 'react-hot-toast';

interface AdminChat {
  id: string;
  username: string;
  userRole: string;
  lastMessage: string;
  unread: number;
}

interface Message {
  id: string;
  content: string;
  senderRole: 'admin' | 'user';
  timestamp: string;
}

export default function AdminChatsPage() {
  const [chats, setChats] = useState<AdminChat[]>([]);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChats();
  }, []);

  useEffect(() => {
    if (selectedChat) {
      fetchMessages(selectedChat);
    }
  }, [selectedChat]);

  const fetchChats = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/chats`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await response.json();
      setChats(data.chats || []);
    } catch (error) {
      toast.error('Failed to load chats');
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (chatId: string) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/chats/${chatId}/messages`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await response.json();
      setMessages(data.messages || []);
    } catch (error) {
      toast.error('Failed to load messages');
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChat) return;

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/chats/${selectedChat}/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ content: newMessage }),
      });

      if (response.ok) {
        setNewMessage('');
        fetchMessages(selectedChat);
        toast.success('Message sent');
      }
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  return (
    <div className="min-h-screen bg-dark py-8">
      <div className="max-w-7xl mx-auto px-4 h-[calc(100vh-200px)]">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Admin Support Chat</h1>
          <p className="text-slate-400">All buyer-seller communication passes through here</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[500px]">
          {/* Chat List */}
          <div className="card p-4 overflow-y-auto">
            <h2 className="font-bold mb-4">Active Chats</h2>
            {loading ? (
              <p className="text-slate-400 text-sm">Loading chats...</p>
            ) : chats.length === 0 ? (
              <p className="text-slate-400 text-sm">No chats</p>
            ) : (
              <div className="space-y-2">
                {chats.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => setSelectedChat(chat.id)}
                    className={`w-full text-left p-3 rounded-lg transition relative ${
                      selectedChat === chat.id
                        ? 'bg-primary-600'
                        : 'hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{chat.username}</p>
                        <p className="text-xs text-slate-400 truncate">{chat.lastMessage}</p>
                      </div>
                      {chat.unread > 0 && (
                        <span className="ml-2 w-5 h-5 bg-red-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {chat.unread}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Messages */}
          <div className="md:col-span-3 card flex flex-col">
            {selectedChat ? (
              <>
                <div className="border-b border-slate-800 p-4">
                  <h3 className="font-bold">Chat with {selectedChat}</h3>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.senderRole === 'admin' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs p-3 rounded-lg ${
                          msg.senderRole === 'admin'
                            ? 'bg-primary-600'
                            : 'bg-slate-800'
                        }`}
                      >
                        <p className="text-sm">{msg.content}</p>
                        <p className="text-xs text-slate-400 mt-1">{msg.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="border-t border-slate-800 p-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your response..."
                      className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500"
                    />
                    <button
                      type="submit"
                      className="btn-gradient px-4 py-2 rounded-lg hover:opacity-90 transition"
                    >
                      <Send size={20} />
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-center">
                <div>
                  <MessageSquare size={48} className="mx-auto text-slate-600 mb-4" />
                  <p className="text-slate-400">Select a chat to view messages</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
