'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Flag, MapPin, MessageSquare, Shield } from 'lucide-react';
import { auth } from '@/lib/firebase';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.app.borrowgrid.subhr.in/api/v1';

const FALLBACK_LISTING = {
  id: 'list_bike_01',
  title: 'Mountain Bike',
  description:
    'Reliable mountain bike for both city rides and off-road trails. Helmet included.',
  condition: 'LIKE_NEW',
  rentalPrice: 29900,
  locality: 'Patia, Near KIIT Gate 3',
  city: 'Bhubaneswar',
  owner: { id: 'usr_harley', name: 'Harley Obrien' },
  images: [
    {
      url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=80',
    },
  ],
};

function formatInr(paisa) {
  return `₹${Math.round((paisa || 0) / 100).toLocaleString('en-IN')}`;
}

export default function ListingDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/listings/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.data) {
          setListing(json.data);
        } else if (active) {
          setListing({ ...FALLBACK_LISTING, id });
        }
      })
      .catch(() => {
        if (active) setListing({ ...FALLBACK_LISTING, id });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  async function getTokenOrRedirect() {
    const user = auth.currentUser;
    if (!user) {
      router.push('/login');
      return null;
    }
    return user.getIdToken();
  }

  async function handleInquiry(e) {
    e.preventDefault();
    setError('');
    setFeedback('');
    const token = await getTokenOrRedirect();
    if (!token) return;

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/inquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          listingId: listing.id,
          ...(startDate ? { startDate } : {}),
          ...(endDate ? { endDate } : {}),
          ...(message.trim() ? { message: message.trim() } : {}),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Failed to send inquiry');
      setFeedback('Rental inquiry sent! Track it in your Dashboard.');
      setMessage('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleChat() {
    const token = await getTokenOrRedirect();
    if (!token) return;
    try {
      await fetch(`${API_BASE}/conversations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ listingId: listing.id }),
      });
      router.push('/messages');
    } catch {
      router.push('/messages');
    }
  }

  async function handleReport() {
    const token = await getTokenOrRedirect();
    if (!token) return;
    const reason = window.prompt('Reason for reporting this listing:');
    if (!reason || reason.trim().length < 3) return;
    try {
      await fetch(`${API_BASE}/reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          targetType: 'LISTING',
          targetId: listing.id,
          reason: reason.trim(),
        }),
      });
      setFeedback('Listing reported. Thank you for keeping Borrowgrid safe.');
    } catch {}
  }

  if (loading || !listing) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-24 px-6">
        <div className="max-w-6xl mx-auto">Loading listing...</div>
      </div>
    );
  }

  const imageUrl =
    listing.images?.[0]?.url ||
    listing.images?.[0] ||
    FALLBACK_LISTING.images[0].url;

  return (
    <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white mb-8"
        >
          <ArrowLeft size={16} />
          Back to Explore
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Photo + Description */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[16/10] w-full bg-[#181817] border border-white/10 overflow-hidden">
              <img
                src={imageUrl}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-[#181817] border border-white/10 p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-white/50">
                    {listing.condition?.replace('_', ' ') || 'GOOD'}
                  </span>
                  <h1 className="text-3xl font-semibold tracking-tight text-[#f2f2ef] mt-1">
                    {listing.title}
                  </h1>
                </div>
                <p className="text-2xl font-semibold text-[#f2f2ef]">
                  {formatInr(listing.rentalPrice)}
                  <span className="text-xs font-normal text-white/50">/day</span>
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-white/60">
                <MapPin size={15} />
                <span>
                  {listing.locality || 'Patia'}, {listing.city || 'Bhubaneswar'}
                </span>
              </div>

              <p className="text-sm text-white/75 leading-relaxed pt-2 border-t border-white/10">
                {listing.description}
              </p>
            </div>
          </div>

          {/* Right: Owner + Inquiry Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#181817] border border-white/10 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase tracking-wider text-white/50">
                    Listed by
                  </span>
                  <p className="text-base font-semibold text-[#f2f2ef] mt-0.5">
                    {listing.owner?.name || 'Borrowgrid Neighbor'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleChat}
                  className="px-4 py-2 bg-[#242423] border border-white/15 hover:border-white/35 text-xs font-medium text-[#f2f2ef] inline-flex items-center gap-2"
                >
                  <MessageSquare size={14} />
                  Chat
                </button>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-white/55 pt-3 border-t border-white/10">
                <Shield size={15} className="shrink-0 mt-0.5" />
                <span>
                  Self-pickup only at a mutually agreed public landmark. Exact addresses stay private.
                </span>
              </div>
            </div>

            <form
              onSubmit={handleInquiry}
              className="bg-[#181817] border border-white/10 p-6 space-y-4"
            >
              <h2 className="text-lg font-semibold text-[#f2f2ef]">
                Send Rental Inquiry
              </h2>

              {error ? (
                <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
                  {error}
                </div>
              ) : null}
              {feedback ? (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                  {feedback}
                </div>
              ) : null}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/60 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-[#121212] border border-white/15 px-3 py-2 text-xs text-[#f2f2ef]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-[#121212] border border-white/15 px-3 py-2 text-xs text-[#f2f2ef]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-white/60 mb-1">
                  Message to Owner
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi! Is this available for pickup near KIIT?"
                  className="w-full bg-[#121212] border border-white/15 px-3 py-2 text-sm text-[#f2f2ef] placeholder-white/35"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-[#f2f2ef] text-[#121212] text-sm font-semibold hover:bg-neutral-200 transition-colors disabled:opacity-50"
              >
                {submitting ? 'Sending...' : 'Send Rental Inquiry'}
              </button>

              <button
                type="button"
                onClick={handleReport}
                className="w-full py-2.5 bg-transparent border border-white/10 text-white/50 hover:text-white text-xs inline-flex items-center justify-center gap-1.5"
              >
                <Flag size={13} />
                Report this listing
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
