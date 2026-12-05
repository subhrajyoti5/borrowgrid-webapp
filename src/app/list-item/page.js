'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, ImagePlus, X } from 'lucide-react';
import { auth } from '@/lib/firebase';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.borrowgrid.subhr.in/api/v1';

export default function ListItemPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [categories, setCategories] = useState([
    { id: 'bikes', name: 'Bikes' },
    { id: 'cameras', name: 'Cameras' },
    { id: 'tents', name: 'Tents' },
    { id: 'gaming', name: 'Gaming' },
    { id: 'tools', name: 'Tools' },
    { id: 'sports', name: 'Sports' },
  ]);
  const [categoryId, setCategoryId] = useState('bikes');

  useEffect(() => {
    fetch(`${API_BASE}/categories`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.data && Array.isArray(json.data) && json.data.length > 0) {
          setCategories(json.data);
          setCategoryId(json.data[0].id);
        }
      })
      .catch(() => {});
  }, []);
  const [condition, setCondition] = useState('LIKE_NEW');
  const [priceInr, setPriceInr] = useState('');
  const [locality, setLocality] = useState('Patia, Near KIIT Campus');
  const [city, setCity] = useState('Bhubaneswar');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]); // { file, preview }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleFileSelect(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const next = files.slice(0, 5 - images.length).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages((prev) => [...prev, ...next]);
    e.target.value = '';
  }

  function removeImage(index) {
    setImages((prev) => {
      const target = prev[index];
      if (target?.preview) URL.revokeObjectURL(target.preview);
      return prev.filter((_, i) => i !== index);
    });
  }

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

      const listingId = json.data?.id;
      if (listingId && images.length > 0) {
        await Promise.all(
          images.map(async ({ file }, position) => {
            const urlRes = await fetch(`${API_BASE}/listings/${listingId}/images`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                contentType: file.type || 'image/jpeg',
                position,
              }),
            });
            if (!urlRes.ok) return;
            const urlJson = await urlRes.json();
            const uploadUrl = urlJson.data?.uploadUrl;
            if (uploadUrl) {
              await fetch(uploadUrl, {
                method: 'PUT',
                headers: { 'Content-Type': file.type || 'image/jpeg' },
                body: file,
              });
            }
          })
        );
      }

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
              Product Photos (up to 5)
            </label>
            <div className="flex flex-wrap gap-3">
              {/* Mobile-only Camera Capture */}
              <label className="md:hidden cursor-pointer px-4 py-3 bg-[#242423] border border-white/15 hover:border-white/35 text-xs font-medium text-[#f2f2ef] inline-flex items-center gap-2">
                <Camera size={16} />
                <span>Take Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>

              {/* File Upload */}
              <label className="cursor-pointer px-4 py-3 bg-[#121212] border border-white/15 hover:border-white/35 text-xs font-medium text-[#f2f2ef] inline-flex items-center gap-2">
                <ImagePlus size={16} />
                <span>Upload Image</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>
            </div>

            {images.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-3">
                {images.map((img, i) => (
                  <div
                    key={img.preview}
                    className="relative aspect-square bg-[#121212] border border-white/15 overflow-hidden"
                  >
                    <img
                      src={img.preview}
                      alt={`Preview ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      aria-label="Remove image"
                      className="absolute top-1 right-1 p-1 bg-[#121212]/80 text-white hover:bg-black"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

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
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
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
