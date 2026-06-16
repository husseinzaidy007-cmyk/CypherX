'use client';

import { useState, useEffect } from 'react';
import { Check, X, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

interface Submission {
  id: string;
  title: string;
  seller: { username: string; email: string };
  price: number;
  coins: string;
  status: string;
  createdAt: string;
}

const ADMIN_TAX = 6000;

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending_review');

  useEffect(() => {
    fetchSubmissions();
  }, [filter]);

  const fetchSubmissions = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/submissions?status=${filter}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      const data = await response.json();
      setSubmissions(data.submissions || []);
    } catch (error) {
      toast.error('Failed to load submissions');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/submissions/${id}/approve`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      toast.success('Account approved!');
      fetchSubmissions();
    } catch (error) {
      toast.error('Failed to approve');
    }
  };

  const handleReject = async (id: string) => {
    const reason = prompt('Rejection reason:');
    if (!reason) return;

    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/submissions/${id}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ reason }),
      });
      toast.success('Account rejected');
      fetchSubmissions();
    } catch (error) {
      toast.error('Failed to reject');
    }
  };

  return (
    <div className="min-h-screen bg-dark py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Account Submissions</h1>
          <p className="text-slate-400">Review and approve/reject account listings</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-4 mb-8">
          {['pending_review', 'approved', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                filter === status
                  ? 'btn-gradient'
                  : 'bg-slate-800 hover:bg-slate-700'
              }`}
            >
              {status === 'pending_review' ? 'Pending' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Submissions Table */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-400">Loading submissions...</p>
          </div>
        ) : submissions.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-slate-400">No submissions found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.map((submission) => {
              const totalPrice = submission.price + ADMIN_TAX;
              return (
                <div key={submission.id} className="card p-6 hover:border-primary-600 transition">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-2">{submission.title}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm text-slate-400">
                        <div>
                          <p className="text-xs text-slate-500">Seller</p>
                          <p className="font-semibold text-white">{submission.seller.username}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Email</p>
                          <p className="font-semibold text-white">{submission.seller.email}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Coins</p>
                          <p className="font-semibold text-white">{submission.coins}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Price (Total)</p>
                          <p className="font-semibold text-gold">
                            {totalPrice.toLocaleString()} TSH
                          </p>
                          <p className="text-xs text-slate-500">+6000 TSH tax</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-400">
                        Submitted {new Date(submission.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 ml-4">
                      <Link
                        href={`/admin/submissions/${submission.id}`}
                        className="p-2 hover:bg-slate-800 rounded-lg transition"
                        title="View Details"
                      >
                        <MessageSquare size={20} />
                      </Link>
                      {submission.status === 'pending_review' && (
                        <>
                          <button
                            onClick={() => handleApprove(submission.id)}
                            className="p-2 bg-green-600/20 hover:bg-green-600/30 text-green-400 rounded-lg transition"
                            title="Approve"
                          >
                            <Check size={20} />
                          </button>
                          <button
                            onClick={() => handleReject(submission.id)}
                            className="p-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition"
                            title="Reject"
                          >
                            <X size={20} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
