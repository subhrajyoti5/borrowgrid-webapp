'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { Send } from 'lucide-react';
import { auth } from '@/lib/firebase';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.borrowgrid.subhr.in/api/v1';

export default function MessagesPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [selectedConv, setSelectedConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        router.push('/login');
        return;
      }
      setUser(fbUser);
      const token = await fbUser.getIdToken();
      try {
        const res = await fetch(`${API_BASE}/conversations`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const json = await res.json();
          const list = json.data || [];
          setConversations(list);
          if (list.length > 0) setSelectedConv(list[0]);
        }
      } catch {}
      setLoading(false);
    });
    return () => unsub();
  }, [router]);

  useEffect(() => {
    if (!selectedConv || !user) return;
    let active = true;
    user.getIdToken().then((token) =>
      fetch(`${API_BASE}/conversations/${selectedConv.id}/messages`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          if (active && j?.data) setMessages(j.data);
        })
        .catch(() => {})
    );
    return () => {
      active = false;
    };
  }, [selectedConv, user]);

  async function handleRentalAction(endpoint) {
    if (!user || !selectedConv) return;
    const token = await user.getIdToken();
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({}),
    });
    if (res.ok) {
      const msgRes = await fetch(`${API_BASE}/conversations/${selectedConv.id}/messages`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (msgRes.ok) {
        const j = await msgRes.json();
        if (j?.data) setMessages(j.data);
      }
    }
  }

  async function handleSend(e) {
    e.preventDefault();
    if (!draft.trim() || !selectedConv || !user) return;
    const text = draft.trim();
    setDraft('');
    const token = await user.getIdToken();
    const res = await fetch(`${API_BASE}/conversations/${selectedConv.id}/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content: text }),
    });
    if (res.ok) {
      const json = await res.json();
      if (json.data) setMessages((prev) => [...prev, json.data]);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-24 px-6">
        <div className="max-w-6xl mx-auto">Loading messages...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold tracking-tight text-[#f2f2ef] mb-8">
          Messages
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 border border-white/10 bg-[#181817] min-h-[520px]">
          {/* Conversations List */}
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-white/10">
            {conversations.length === 0 ? (
              <div className="p-6 text-sm text-white/50">No conversations yet.</div>
            ) : (
              conversations.map((conv) => (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setSelectedConv(conv)}
                  className={`w-full text-left p-4 border-b border-white/10 transition-colors ${
                    selectedConv?.id === conv.id ? 'bg-[#242423]' : 'hover:bg-white/5'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#f2f2ef] line-clamp-1">
                    {conv.listing?.title || 'Conversation'}
                  </p>
                  <p className="text-xs text-white/55 mt-1 line-clamp-1">
                    {conv.messages?.[0]?.content || 'Open to view messages'}
                  </p>
                </button>
              ))
            )}
          </div>

          {/* Active Thread */}
          <div className="md:col-span-8 flex flex-col justify-between">
            <div className="p-6 space-y-3 flex-1 overflow-y-auto max-h-[420px]">
              {!selectedConv ? (
                <p className="text-sm text-white/50">Select a conversation.</p>
              ) : messages.length === 0 ? (
                <p className="text-sm text-white/50">No messages yet. Say hello!</p>
              ) : (
                messages.map((m) => (
                  <div key={m.id} className="p-3 bg-[#121212] border border-white/10">
                    <p className="text-sm text-[#f2f2ef]">{m.content}</p>
                  </div>
                ))
              )}
            </div>

            {selectedConv ? (
              <div>
                {/* Contextual Rental Action Chips */}
                <div className="px-4 py-2.5 border-t border-white/10 flex flex-wrap gap-2 bg-[#141413]">
                  {selectedConv.inquiry?.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleRentalAction(`/inquiries/${selectedConv.inquiry.id}/accept`)}
                        className="px-3 py-1.5 bg-[#f2f2ef] text-[#121212] text-xs font-semibold"
                      >
                        Confirmed
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRentalAction(`/inquiries/${selectedConv.inquiry.id}/decline`)}
                        className="px-3 py-1.5 bg-[#242423] border border-white/15 text-white/80 text-xs"
                      >
                        Rejected
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRentalAction(`/inquiries/${selectedConv.inquiry.id}/close`)}
                        className="px-3 py-1.5 bg-[#242423] border border-white/15 text-white/80 text-xs"
                      >
                        Cancelled
                      </button>
                    </>
                  ) : null}
                  {selectedConv.booking?.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleRentalAction(`/bookings/${selectedConv.booking.id}/return/confirm`)}
                        className="px-3 py-1.5 bg-[#242423] border border-white/15 text-white/85 text-xs"
                      >
                        Returned
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRentalAction(`/bookings/${selectedConv.booking.id}/return/receipt`)}
                        className="px-3 py-1.5 bg-[#f2f2ef] text-[#121212] text-xs font-semibold"
                      >
                        Completed
                      </button>
                    </>
                  ) : null}
                  {selectedConv.listing?.id ? (
                    <button
                      type="button"
                      onClick={() => handleRentalAction(`/listings/${selectedConv.listing.id}/lend-again`)}
                      className="px-3 py-1.5 bg-[#242423] border border-white/15 text-white/85 text-xs"
                    >
                      Lend it again
                    </button>
                  ) : null}
                </div>

                <form
                  onSubmit={handleSend}
                  className="p-4 border-t border-white/10 flex gap-2"
                >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-[#121212] border border-white/15 px-4 py-2.5 text-sm text-[#f2f2ef]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#f2f2ef] text-[#121212] text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Send size={14} />
                  Send
                </button>
              </form>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
