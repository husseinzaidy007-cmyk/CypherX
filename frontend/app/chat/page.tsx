'use client';

import { useState, useEffect } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import toast from 'react-hot-toast';

interface Message {
  id: string;
  content: string;
  sender: { id: string; username: string };
  timestamp: string;
}

export default function AdminChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);

  useEffect(() => {
    // Fetch admin chats
    setLoading(false);
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChat) return;

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chat/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          recipientId: selectedChat,
          content: newMessage,
        }),
      });

      if (response.ok) {
        setNewMessage('');
        toast.success('Message sent');
      }
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  return (
    <div className="min-h-screen bg-dark py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Support Chat</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[600px]">
          {/* Chat List */}
          <div className="card p-4 overflow-y-auto">
            <h2 className="font-bold mb-4">Conversations</h2>
            <div className="space-y-2">
              {[
                { id: '1', username: 'ProPlayer123', lastMessage: 'When will my account be approved?' },
                { id: '2', username: 'TopTrader', lastMessage: 'I have a problem with my order' },
              ].map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`w-full text-left p-3 rounded-lg transition ${
                    selectedChat === chat.id
                      ? 'bg-primary-600'
                      : 'hover:bg-slate-800'
                  }`}
                >
                  <p className="font-semibold text-sm">{chat.username}</p>
                  <p className="text-xs text-slate-400 truncate">{chat.lastMessage}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="md:col-span-3 card flex flex-col">
            {selectedChat ? (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender.id === 'admin' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs p-3 rounded-lg ${
                          msg.sender.id === 'admin'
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
                      placeholder="Type your message..."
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
                  <p className="text-slate-400">Select a conversation to start chatting</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
