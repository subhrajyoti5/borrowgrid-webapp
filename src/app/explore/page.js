'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { MapPin, Search, SlidersHorizontal } from 'lucide-react';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.app.borrowgrid.subhr.in/api/v1';

const FALLBACK_CATEGORIES = [
  { id: 'all', name: 'All', slug: 'all' },
  { id: 'cameras', name: 'Cameras', slug: 'cameras' },
  { id: 'bikes', name: 'Bikes', slug: 'bikes' },
  { id: 'tents', name: 'Tents', slug: 'tents' },
  { id: 'gaming', name: 'Gaming', slug: 'gaming' },
  { id: 'tools', name: 'Tools', slug: 'tools' },
  { id: 'sports', name: 'Sports', slug: 'sports' },
];

const FALLBACK_LISTINGS = [
  {
    id: 'list_bike_01',
    title: 'Mountain Bike',
    description: 'Reliable mountain bike for city rides and off-road trails. Helmet included.',
    condition: 'LIKE_NEW',
    rentalPrice: 29900,
    locality: 'Patia, Near KIIT Gate 3',
    city: 'Bhubaneswar',
    category: { id: 'bikes', name: 'Bikes', slug: 'bikes' },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'list_tent_02',
    title: 'Camping Tent 4P',
    description: 'Waterproof outdoor dome tent for up to 4 persons. Easy 10-minute setup.',
    condition: 'LIKE_NEW',
    rentalPrice: 49900,
    locality: 'Patia, Near KIIT Campus',
    city: 'Bhubaneswar',
    category: { id: 'tents', name: 'Tents', slug: 'tents' },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'list_camera_03',
    title: 'Sony Alpha A7 IV',
    description: 'Full-frame 33MP camera with 24-70mm f/2.8 lens for shoots and 4K video.',
    condition: 'NEW',
    rentalPrice: 129900,
    locality: 'Infocity Road',
    city: 'Bhubaneswar',
    category: { id: 'cameras', name: 'Cameras', slug: 'cameras' },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'list_gaming_04',
    title: 'PlayStation VR2',
    description: 'Next-generation VR headset with dual sense controllers.',
    condition: 'LIKE_NEW',
    rentalPrice: 69900,
    locality: 'KIIT Square',
    city: 'Bhubaneswar',
    category: { id: 'gaming', name: 'Gaming', slug: 'gaming' },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'list_tools_05',
    title: 'Bosch Cordless Drill Kit',
    description: '18V cordless drill driver with full bit set and carry case.',
    condition: 'GOOD',
    rentalPrice: 19900,
    locality: 'Chandrasekharpur',
    city: 'Bhubaneswar',
    category: { id: 'tools', name: 'Tools', slug: 'tools' },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'list_sports_06',
    title: 'Yonex Badminton Pro Set',
    description: 'Two carbon-fiber rackets with shuttlecock tube and carry bag.',
    condition: 'LIKE_NEW',
    rentalPrice: 14900,
    locality: 'KIIT Stadium Road',
    city: 'Bhubaneswar',
    category: { id: 'sports', name: 'Sports', slug: 'sports' },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
];

function formatInr(paisa) {
  const rupees = Math.round((paisa || 0) / 100);
  return `₹${rupees.toLocaleString('en-IN')}`;
}

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [listings, setListings] = useState(FALLBACK_LISTINGS);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState('newest');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/categories`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json && Array.isArray(json.data) && json.data.length > 0) {
          setCategories([{ id: 'all', name: 'All', slug: 'all' }, ...json.data]);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const params = new URLSearchParams();
    if (selectedCategory && selectedCategory !== 'all') {
      params.set('categoryId', selectedCategory);
    }
    if (query.trim()) {
      params.set('q', query.trim());
    }
    if (sortBy === 'price_asc') params.set('sort', 'price_asc');
    if (sortBy === 'price_desc') params.set('sort', 'price_desc');

    const url = `${API_BASE}/listings${params.toString() ? `?${params.toString()}` : ''}`;

    fetch(url)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json && Array.isArray(json.data) && json.data.length > 0) {
          setListings(json.data);
        } else if (active) {
          setListings(FALLBACK_LISTINGS);
        }
      })
      .catch(() => {
        if (active) setListings(FALLBACK_LISTINGS);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedCategory, query, sortBy]);

  const filteredListings = useMemo(() => {
    let result = [...listings];

    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter(
        (item) =>
          item.category?.slug === selectedCategory ||
          item.category?.id === selectedCategory ||
          item.categoryId === selectedCategory
      );
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (item) =>
          item.title?.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q) ||
          item.locality?.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price_asc') {
      result.sort((a, b) => (a.rentalPrice || 0) - (b.rentalPrice || 0));
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => (b.rentalPrice || 0) - (a.rentalPrice || 0));
    }

    return result;
  }, [listings, selectedCategory, query, sortBy]);

  return (
    <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 border-b border-white/10 pb-8">
          <span className="text-xs uppercase tracking-[0.2em] text-white/50 font-medium">
            Hyperlocal marketplace
          </span>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#f2f2ef] mt-2">
            Explore Listings
          </h1>
          <p className="text-white/60 mt-3 max-w-xl">
            Find items available for rent nearby. Connect directly with owners and arrange safe public meetups.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cameras, bikes, tents, tools..."
              className="w-full bg-[#181817] border border-white/15 pl-11 pr-4 py-3 text-sm text-[#f2f2ef] placeholder-white/40 focus:outline-none focus:border-white/40"
            />
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal size={16} className="text-white/50" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#181817] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef] focus:outline-none focus:border-white/40"
            >
              <option value="newest">Newest first</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const slug = cat.slug || cat.id;
            const active = selectedCategory === slug;
            return (
              <button
                key={slug}
                type="button"
                onClick={() => setSelectedCategory(slug)}
                className={`px-4 py-2 text-sm font-medium border transition-colors ${
                  active
                    ? 'bg-[#f2f2ef] text-[#121212] border-[#f2f2ef]'
                    : 'bg-[#181817] text-white/70 border-white/15 hover:border-white/35 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Listings Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-80 bg-[#181817] border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="bg-[#181817] border border-white/10 p-12 text-center">
            <p className="text-lg font-medium text-[#f2f2ef]">No matching listings found</p>
            <p className="text-sm text-white/55 mt-2">
              Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="mt-6 px-6 py-3 bg-[#f2f2ef] text-[#121212] text-sm font-semibold hover:bg-neutral-200 transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((item) => {
              const imageUrl =
                item.images && item.images.length > 0
                  ? item.images[0].url || item.images[0]
                  : 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80';

              return (
                <Link
                  key={item.id}
                  href={`/listings/${item.id}`}
                  className="group bg-[#181817] border border-white/10 hover:border-white/30 transition-colors flex flex-col"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-[#242423]">
                    <img
                      src={imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {item.condition ? (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#121212]/80 backdrop-blur-sm border border-white/15 text-[11px] uppercase tracking-wider text-white/85">
                        {item.condition.replace('_', ' ')}
                      </span>
                    ) : null}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-[#f2f2ef] tracking-tight line-clamp-1">
                        {item.title}
                      </h2>
                      <p className="text-sm text-white/55 mt-1.5 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-white/55">
                        <MapPin size={13} />
                        <span className="line-clamp-1">
                          {item.locality || item.city || 'Patia, Bhubaneswar'}
                        </span>
                      </div>
                      <p className="text-base font-semibold text-[#f2f2ef]">
                        {formatInr(item.rentalPrice)}
                        <span className="text-xs font-normal text-white/50">/day</span>
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-24 px-6">
          <div className="max-w-7xl mx-auto">Loading listings...</div>
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
