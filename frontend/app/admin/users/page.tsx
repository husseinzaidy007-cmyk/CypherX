'use client';

import { useState, useEffect } from 'react';
import { Shield, Ban, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface UserData {
  id: string;
  username: string;
  email: string;
  role: string;
  totalSales: number;
  rating: number;
  verified: boolean;
  suspendedUntil: string | null;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchUsers();
  }, [filter]);

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/users?filter=${filter}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      const data = await response.json();
      setUsers(data.users || []);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleSuspend = async (userId: string, days: number) => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/users/${userId}/suspend`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ days }),
      });
      toast.success('User suspended');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to suspend user');
    }
  };

  const handleVerify = async (userId: string) => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/users/${userId}/verify`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      toast.success('User verified');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to verify user');
    }
  };

  return (
    <div className="min-h-screen bg-dark py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">User Management</h1>
          <p className="text-slate-400">Manage user accounts, verification, and suspensions</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto">
          {['all', 'unverified', 'suspended', 'sellers'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-6 py-2 rounded-lg font-semibold transition whitespace-nowrap ${
                filter === status ? 'btn-gradient' : 'bg-slate-800 hover:bg-slate-700'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Users Table */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-400">Loading users...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-slate-400">No users found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left py-4 px-4 font-semibold">Username</th>
                  <th className="text-left py-4 px-4 font-semibold">Email</th>
                  <th className="text-left py-4 px-4 font-semibold">Role</th>
                  <th className="text-left py-4 px-4 font-semibold">Status</th>
                  <th className="text-left py-4 px-4 font-semibold">Sales</th>
                  <th className="text-left py-4 px-4 font-semibold">Rating</th>
                  <th className="text-left py-4 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition">
                    <td className="py-4 px-4 font-medium">{user.username}</td>
                    <td className="py-4 px-4 text-slate-400">{user.email}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        user.role === 'admin'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {user.suspendedUntil ? (
                        <span className="flex items-center gap-1 text-red-400">
                          <AlertCircle size={16} />
                          Suspended
                        </span>
                      ) : user.verified ? (
                        <span className="text-green-400">✓ Verified</span>
                      ) : (
                        <span className="text-yellow-400">Unverified</span>
                      )}
                    </td>
                    <td className="py-4 px-4">{user.totalSales}</td>
                    <td className="py-4 px-4">
                      <span className="text-gold font-semibold">{user.rating.toFixed(1)}⭐</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        {!user.verified && (
                          <button
                            onClick={() => handleVerify(user.id)}
                            className="p-2 hover:bg-slate-700 rounded transition"
                            title="Verify"
                          >
                            <Shield size={16} />
                          </button>
                        )}
                        {!user.suspendedUntil && (
                          <button
                            onClick={() => {
                              const days = prompt('Suspend for how many days?');
                              if (days) handleSuspend(user.id, parseInt(days));
                            }}
                            className="p-2 hover:bg-slate-700 rounded transition"
                            title="Suspend"
                          >
                            <Ban size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
