'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { Shield } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { logout } from '@/lib/auth';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.app.borrowgrid.subhr.in/api/v1';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [locality, setLocality] = useState('Patia, Near KIIT Campus');
  const [city, setCity] = useState('Bhubaneswar');
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        router.push('/login');
        return;
      }
      setUser(fbUser);
      setName(fbUser.displayName || '');
      const token = await fbUser.getIdToken();
      try {
        const res = await fetch(`${API_BASE}/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const json = await res.json();
          const u = json.data;
          if (u) {
            if (u.name) setName(u.name);
            if (u.profile?.bio) setBio(u.profile.bio);
            if (u.profile?.locality) setLocality(u.profile.locality);
            if (u.profile?.city) setCity(u.profile.city);
          }
        }
      } catch {}
    });
    return () => unsub();
  }, [router]);

  async function handleSave(e) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setFeedback('');
    try {
      const token = await user.getIdToken();
      const res = await fetch(`${API_BASE}/users/me`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, bio, locality, city }),
      });
      if (res.ok) setFeedback('Profile updated.');
    } finally {
      setSaving(false);
    }
  }

  async function toggleLocation() {
    if (!user) return;
    const token = await user.getIdToken();
    if (!locationEnabled) {
      await fetch(`${API_BASE}/users/me/location`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          latitude: 20.3533,
          longitude: 85.8175,
          locality,
          city,
        }),
      });
      setLocationEnabled(true);
      setFeedback('Midpoint meetup matching enabled.');
    } else {
      await fetch(`${API_BASE}/users/me/location`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      setLocationEnabled(false);
      setFeedback('Stored location removed.');
    }
  }

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  return (
    <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-16 md:py-24 px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-white/50">
              Account
            </span>
            <h1 className="text-3xl font-semibold text-[#f2f2ef] mt-1">Profile</h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="px-5 py-2.5 bg-[#181817] border border-white/15 text-xs font-medium hover:border-white/35"
          >
            Sign out
          </button>
        </div>

        {feedback ? (
          <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
            {feedback}
          </div>
        ) : null}

        <form
          onSubmit={handleSave}
          className="bg-[#181817] border border-white/10 p-6 md:p-8 space-y-5"
        >
          <div>
            <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
              Bio
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef]"
            />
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

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3.5 bg-[#f2f2ef] text-[#121212] text-sm font-semibold hover:bg-neutral-200 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>

        <div className="bg-[#181817] border border-white/10 p-6 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Shield size={18} className="text-white/70 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-[#f2f2ef]">
                Midpoint Meetup Matching
              </h2>
              <p className="text-xs text-white/55 mt-1">
                Exact coordinates are never exposed to other users.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleLocation}
            className={`px-4 py-2 text-xs font-semibold border ${
              locationEnabled
                ? 'bg-[#f2f2ef] text-[#121212] border-[#f2f2ef]'
                : 'bg-[#121212] text-white/75 border-white/15'
            }`}
          >
            {locationEnabled ? 'Enabled' : 'Enable'}
          </button>
        </div>
      </div>
    </div>
  );
}
