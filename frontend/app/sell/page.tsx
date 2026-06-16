'use client';

import { useState } from 'react';
import { Upload, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ADMIN_TAX = 6000;

export default function SellAccountPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    basePrice: '',
    coins: '',
    players: '',
    platform: 'PC',
    teamStrength: '',
    gpAmount: '',
    playerRating: '',
  });
  const [screenshots, setScreenshots] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataObj = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataObj.append(key, value);
      });
      screenshots.forEach((file) => {
        formDataObj.append('screenshots', file);
      });

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/accounts`, {
        method: 'POST',
        body: formDataObj,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        toast.success('Account listing submitted for review!');
        setFormData({
          title: '',
          description: '',
          basePrice: '',
          coins: '',
          players: '',
          platform: 'PC',
          teamStrength: '',
          gpAmount: '',
          playerRating: '',
        });
        setScreenshots([]);
      } else {
        toast.error('Failed to submit listing');
      }
    } catch (error) {
      toast.error('Error submitting listing');
    } finally {
      setLoading(false);
    }
  };

  const totalPrice = formData.basePrice ? parseInt(formData.basePrice) + ADMIN_TAX : 0;

  return (
    <div className="min-h-screen bg-dark py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Sell Your Account</h1>
          <p className="text-slate-400">List your eFootball account for sale. Your listing will be reviewed by our admin team.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Account Details */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-6">Account Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Account Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Elite Squad Bundle"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Platform</label>
                <select
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500"
                >
                  <option>PC</option>
                  <option>PS4</option>
                  <option>PS5</option>
                  <option>Xbox</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Coins Amount</label>
                <input
                  type="text"
                  value={formData.coins}
                  onChange={(e) => setFormData({ ...formData, coins: e.target.value })}
                  placeholder="e.g., 50M"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Base Price (TSH)</label>
                <input
                  type="number"
                  value={formData.basePrice}
                  onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })}
                  placeholder="Base price only"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">GP Amount</label>
                <input
                  type="text"
                  value={formData.gpAmount}
                  onChange={(e) => setFormData({ ...formData, gpAmount: e.target.value })}
                  placeholder="e.g., 500K"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Player Rating</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.playerRating}
                  onChange={(e) => setFormData({ ...formData, playerRating: e.target.value })}
                  placeholder="e.g., 85.5"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your account in detail..."
                rows={5}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500"
                required
              />
            </div>
          </div>

          {/* Screenshots */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-6">Account Screenshots</h2>
            <div className="border-2 border-dashed border-slate-700 rounded-lg p-8 text-center">
              <Upload className="mx-auto mb-3 text-slate-400" size={32} />
              <label className="cursor-pointer">
                <span className="text-primary-400 font-semibold">Click to upload</span> or drag and drop
                <input
                  type="file"
                  multiple
                  onChange={(e) => setScreenshots(Array.from(e.target.files || []))}
                  className="hidden"
                  accept="image/*"
                />
              </label>
              <p className="text-slate-500 text-sm mt-2">PNG, JPG, GIF up to 10MB each</p>
              {screenshots.length > 0 && (
                <p className="text-green-400 mt-2">{screenshots.length} file(s) selected</p>
              )}
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="card p-6 border-primary-600">
            <h2 className="text-2xl font-bold mb-4">Price Breakdown</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Base Price:</span>
                <span>{formData.basePrice ? parseInt(formData.basePrice).toLocaleString() : '0'} TSH</span>
              </div>
              <div className="flex justify-between text-gold">
                <span>Admin Tax (Fixed):</span>
                <span>{ADMIN_TAX.toLocaleString()} TSH</span>
              </div>
              <div className="border-t border-slate-700 pt-3 flex justify-between text-lg font-bold text-primary-400">
                <span>Total Price:</span>
                <span>{totalPrice.toLocaleString()} TSH</span>
              </div>
              <div className="bg-slate-800 p-3 rounded text-sm text-slate-300 flex items-start gap-2 mt-4">
                <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                <span>
                  The admin tax of 6,000 TSH is required for all transactions to cover payment processing, account verification, and platform maintenance.
                </span>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-gradient py-3 rounded-lg font-bold text-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit for Review'}
          </button>
        </form>
      </div>
    </div>
  );
}
