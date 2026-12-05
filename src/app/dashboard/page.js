'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { MapPin, MessageSquare, Plus, Trash2 } from 'lucide-react';
import { auth } from '@/lib/firebase';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.app.borrowgrid.subhr.in/api/v1';

function formatInr(paisa) {
  return `₹${Math.round((paisa || 0) / 100).toLocaleString('en-IN')}`;
}

export default function DashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState('received'); // 'received' | 'sent' | 'listings'
  const [user, setUser] = useState(null);
  const [received, setReceived] = useState([]);
  const [sent, setSent] = useState([]);
  const [myListings, setMyListings] = useState([]);
  const [meetupModal, setMeetupModal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        router.push('/login');
        return;
      }
      setUser(fbUser);
      const token = await fbUser.getIdToken();
      const headers = { Authorization: `Bearer ${token}` };

      try {
        const [rcvdRes, sentRes, meRes] = await Promise.all([
          fetch(`${API_BASE}/inquiries?role=lender`, { headers }),
          fetch(`${API_BASE}/inquiries?role=borrower`, { headers }),
          fetch(`${API_BASE}/users/me`, { headers }),
        ]);

        if (rcvdRes.ok) {
          const j = await rcvdRes.json();
          setReceived(j.data || []);
        }
        if (sentRes.ok) {
          const j = await sentRes.json();
          setSent(j.data || []);
        }
        if (meRes.ok) {
          const meJson = await meRes.json();
          const ownerId = meJson.data?.id;
          if (ownerId) {
            const listRes = await fetch(`${API_BASE}/listings?ownerId=${ownerId}`, { headers });
            if (listRes.ok) {
              const lj = await listRes.json();
              setMyListings(lj.data || []);
            }
          }
        }
      } catch {}
      setLoading(false);
    });
    return () => unsub();
  }, [router]);

  async function updateInquiryStatus(id, action) {
    if (!user) return;
    const token = await user.getIdToken();
    const res = await fetch(`${API_BASE}/inquiries/${id}/${action}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const statusMap = { accept: 'ACCEPTED', decline: 'DECLINED', close: 'CLOSED' };
      const nextStatus = statusMap[action];
      setReceived((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: nextStatus } : i))
      );
      setSent((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: nextStatus } : i))
      );
    }
  }

  async function openMeetupSuggestions(inquiryId) {
    if (!user) return;
    const token = await user.getIdToken();
    const res = await fetch(`${API_BASE}/inquiries/${inquiryId}/meeting-suggestions`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const json = await res.json();
      setMeetupModal(json.data);
    }
  }

  async function archiveListing(id) {
    if (!user) return;
    const token = await user.getIdToken();
    const res = await fetch(`${API_BASE}/listings/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setMyListings((prev) => prev.filter((l) => l.id !== id));
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-24 px-6">
        <div className="max-w-6xl mx-auto">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-white/10 pb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-white/50 font-medium">
              Borrow &amp; Lend
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-[#f2f2ef] mt-2">
              Dashboard
            </h1>
          </div>
          <div className="flex gap-3">
            <Link
              href="/list-item"
              className="px-5 py-3 bg-[#f2f2ef] text-[#121212] text-sm font-semibold inline-flex items-center gap-2 hover:bg-neutral-200"
            >
              <Plus size={16} />
              List an item
            </Link>
            <Link
              href="/profile"
              className="px-5 py-3 bg-[#181817] border border-white/15 text-[#f2f2ef] text-sm font-medium hover:border-white/35"
            >
              Profile
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setTab('received')}
            className={`px-5 py-2.5 text-sm font-medium border ${
              tab === 'received'
                ? 'bg-[#f2f2ef] text-[#121212] border-[#f2f2ef]'
                : 'bg-[#181817] text-white/70 border-white/15'
            }`}
          >
            Received Inquiries ({received.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('sent')}
            className={`px-5 py-2.5 text-sm font-medium border ${
              tab === 'sent'
                ? 'bg-[#f2f2ef] text-[#121212] border-[#f2f2ef]'
                : 'bg-[#181817] text-white/70 border-white/15'
            }`}
          >
            Sent Inquiries ({sent.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('listings')}
            className={`px-5 py-2.5 text-sm font-medium border ${
              tab === 'listings'
                ? 'bg-[#f2f2ef] text-[#121212] border-[#f2f2ef]'
                : 'bg-[#181817] text-white/70 border-white/15'
            }`}
          >
            My Listings ({myListings.length})
          </button>
        </div>

        {/* Tab Content */}
        {tab === 'listings' ? (
          myListings.length === 0 ? (
            <div className="bg-[#181817] border border-white/10 p-10 text-center text-white/60">
              You haven&apos;t listed any items yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myListings.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#181817] border border-white/10 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-[#f2f2ef]">{item.title}</h3>
                    <p className="text-sm text-white/60 mt-1">
                      {formatInr(item.rentalPrice)}/day • {item.locality || 'Patia'}
                    </p>
                  </div>
                  <div className="flex gap-2 pt-3 border-t border-white/10">
                    <Link
                      href={`/listings/${item.id}`}
                      className="flex-1 py-2 text-center bg-[#242423] border border-white/15 text-xs font-medium"
                    >
                      View
                    </Link>
                    <button
                      type="button"
                      onClick={() => archiveListing(item.id)}
                      className="px-3 py-2 bg-red-500/10 border border-red-500/30 text-red-300 text-xs inline-flex items-center gap-1"
                    >
                      <Trash2 size={13} />
                      Archive
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="space-y-4">
            {(tab === 'received' ? received : sent).length === 0 ? (
              <div className="bg-[#181817] border border-white/10 p-10 text-center text-white/60">
                No inquiries here yet.
              </div>
            ) : (
              (tab === 'received' ? received : sent).map((inq) => (
                <div
                  key={inq.id}
                  className="bg-[#181817] border border-white/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="text-xs px-2.5 py-0.5 bg-[#242423] border border-white/15 uppercase tracking-wider">
                        {inq.status}
                      </span>
                      <h3 className="text-base font-semibold text-[#f2f2ef]">
                        {inq.listing?.title || 'Rental Item'}
                      </h3>
                    </div>
                    {inq.message ? (
                      <p className="text-sm text-white/65">&ldquo;{inq.message}&rdquo;</p>
                    ) : null}
                    <p className="text-xs text-white/45">
                      {tab === 'received'
                        ? `From: ${inq.borrower?.name || 'Borrower'}`
                        : `Owner: ${inq.lender?.name || 'Owner'}`}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Link
                      href="/messages"
                      className="px-4 py-2 bg-[#242423] border border-white/15 text-xs font-medium inline-flex items-center gap-1.5"
                    >
                      <MessageSquare size={14} />
                      Chat
                    </Link>

                    {inq.status === 'ACCEPTED' ? (
                      <button
                        type="button"
                        onClick={() => openMeetupSuggestions(inq.id)}
                        className="px-4 py-2 bg-[#f2f2ef] text-[#121212] text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <MapPin size={14} />
                        Meetup Points
                      </button>
                    ) : null}

                    {tab === 'received' && inq.status === 'PENDING' ? (
                      <>
                        <button
                          type="button"
                          onClick={() => updateInquiryStatus(inq.id, 'accept')}
                          className="px-4 py-2 bg-[#f2f2ef] text-[#121212] text-xs font-semibold"
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          onClick={() => updateInquiryStatus(inq.id, 'decline')}
                          className="px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-300 text-xs"
                        >
                          Decline
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Meetup Suggestions Modal */}
        {meetupModal ? (
          <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-6">
            <div className="w-full max-w-lg bg-[#181817] border border-white/15 p-6 space-y-4">
              <h3 className="text-xl font-semibold text-[#f2f2ef]">
                Safe Public Meetup Suggestions
              </h3>
              <p className="text-xs text-white/60">
                {meetupModal.message || 'Exact coordinates are never exposed.'}
              </p>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {(meetupModal.suggestions || []).map((pt) => (
                  <div key={pt.id} className="p-4 bg-[#121212] border border-white/10">
                    <p className="font-semibold text-sm text-[#f2f2ef]">{pt.name}</p>
                    <p className="text-xs text-white/60 mt-1">{pt.publicAddress}</p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setMeetupModal(null)}
                className="w-full py-3 bg-[#f2f2ef] text-[#121212] text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
