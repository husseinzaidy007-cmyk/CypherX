'use client';

import { useState, useEffect } from 'react';
import { Users, Package, TrendingUp, DollarSign, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface DashboardStats {
  totalUsers: number;
  totalListings: number;
  totalSold: number;
  totalRevenue: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalListings: 0,
    totalSold: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Check if user is admin
    if (user?.role !== 'admin') {
      router.push('/');
      return;
    }

    // Fetch dashboard data
    const fetchStats = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/dashboard`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        const data = await response.json();
        setStats(data.stats);
      } catch (error) {
        toast.error('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user, router]);

  const StatCard = ({
    icon: Icon,
    label,
    value,
  }: {
    icon: React.ReactNode;
    label: string;
    value: string | number;
  }) => (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className="w-12 h-12 bg-primary-600/20 rounded-lg flex items-center justify-center text-primary-400">
          {Icon}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-slate-400 text-sm">Welcome, {user?.email}</p>
          </div>
          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="flex items-center gap-2 px-4 py-2 hover:bg-slate-800 rounded-lg transition"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard icon={<Users size={24} />} label="Total Users" value={stats.totalUsers} />
          <StatCard icon={<Package size={24} />} label="Active Listings" value={stats.totalListings} />
          <StatCard icon={<TrendingUp size={24} />} label="Accounts Sold" value={stats.totalSold} />
          <StatCard
            icon={<DollarSign size={24} />}
            label="Total Revenue"
            value={`${(stats.totalRevenue / 1000).toFixed(1)}K TSH`}
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link
            href="/admin/submissions"
            className="card p-6 hover:border-primary-600 transition group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary-400">Submissions</h3>
                <p className="text-slate-400 text-sm">Review pending account listings</p>
              </div>
              <Package className="text-primary-600" size={32} />
            </div>
          </Link>

          <Link
            href="/admin/users"
            className="card p-6 hover:border-primary-600 transition group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary-400">Users</h3>
                <p className="text-slate-400 text-sm">Manage user accounts and roles</p>
              </div>
              <Users className="text-primary-600" size={32} />
            </div>
          </Link>

          <Link
            href="/admin/chats"
            className="card p-6 hover:border-primary-600 transition group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary-400">Support Chat</h3>
                <p className="text-slate-400 text-sm">Chat with users and sellers</p>
              </div>
              <Package className="text-primary-600" size={32} />
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-4 border-b border-slate-800">
              <div>
                <p className="font-semibold">New account submission from ProPlayer123</p>
                <p className="text-slate-400 text-sm">5 minutes ago</p>
              </div>
              <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">Pending</span>
            </div>
            <div className="flex items-center justify-between py-4 border-b border-slate-800">
              <div>
                <p className="font-semibold">Account approved: Elite Squad Bundle</p>
                <p className="text-slate-400 text-sm">15 minutes ago</p>
              </div>
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">Approved</span>
            </div>
            <div className="flex items-center justify-between py-4">
              <div>
                <p className="font-semibold">New user registration: NewPlayer</p>
                <p className="text-slate-400 text-sm">1 hour ago</p>
              </div>
              <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">New User</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
