'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.app.borrowgrid.subhr.in/api/v1';

export default function ListItemPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState('bikes');
  const [condition, setCondition] = useState('LIKE_NEW');
  const [priceInr, setPriceInr] = useState('');
  const [locality, setLocality] = useState('Patia, Near KIIT Campus');
  const [city, setCity] = useState('Bhubaneswar');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const user = auth.currentUser;
    if (!user) {
      router.push('/login');
      return;
    }

    const rentalPrice = Math.round((parseFloat(priceInr) || 0) * 100);
    if (rentalPrice <= 0) {
      setError('Please enter a valid daily rate in INR.');
      return;
    }

    setLoading(true);
    try {
      const token = await user.getIdToken();
      const res = await fetch(`${API_BASE}/listings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          categoryId,
          title: title.trim(),
          description: description.trim(),
          condition,
          rentalPrice,
          priceUnit: 'PER_DAY',
          locality: locality.trim(),
          city: city.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Failed to publish listing');
      router.push('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-16 md:py-24 px-6">
      <div className="max-w-2xl mx-auto bg-[#181817] border border-white/10 p-8 md:p-10">
        <span className="text-xs uppercase tracking-[0.2em] text-white/50 font-medium">
          Lend your gear
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-[#f2f2ef] mt-2 mb-8">
          List an Item for Rent
        </h1>

        {error ? (
          <div className="mb-6 p-3.5 bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
              Item Title
            </label>
            <input
              type="text"
              required
              minLength={3}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Mountain Bike, Sony A7 IV"
              className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
                Category
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-[#121212] border border-white/15 px-3 py-3 text-sm text-[#f2f2ef]"
              >
                <option value="bikes">Bikes</option>
                <option value="cameras">Cameras</option>
                <option value="tents">Tents</option>
                <option value="gaming">Gaming</option>
                <option value="tools">Tools</option>
                <option value="sports">Sports</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
                Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full bg-[#121212] border border-white/15 px-3 py-3 text-sm text-[#f2f2ef]"
              >
                <option value="NEW">New</option>
                <option value="LIKE_NEW">Like New</option>
                <option value="GOOD">Good</option>
                <option value="FAIR">Fair</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
                Daily Rate (₹)
              </label>
              <input
                type="number"
                required
                min="1"
                value={priceInr}
                onChange={(e) => setPriceInr(e.target.value)}
                placeholder="299"
                className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
                Locality
              </label>
              <input
                type="text"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
              Description
            </label>
            <textarea
              rows={4}
              required
              minLength={10}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe item condition, included accessories, and pickup notes..."
              className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#f2f2ef] text-[#121212] text-sm font-semibold hover:bg-neutral-200 transition-colors disabled:opacity-50"
          >
            {loading ? 'Publishing...' : 'Publish Listing'}
          </button>
        </form>
      </div>
    </div>
  );
}
