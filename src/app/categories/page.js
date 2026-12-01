'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Camera,
  Bike,
  Tent,
  Gamepad2,
  Headphones,
  Wrench,
  BookOpen,
  Dumbbell,
  ArrowUpRight,
} from 'lucide-react';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.app.borrowgrid.subhr.in/api/v1';

const FALLBACK_CATEGORIES = [
  {
    id: 'cameras',
    name: 'Cameras & Gear',
    slug: 'cameras',
    description: 'DSLR, mirrorless bodies, lenses, tripods, and lighting kits.',
    count: 24,
  },
  {
    id: 'bikes',
    name: 'Bikes & Cycles',
    slug: 'bikes',
    description: 'Mountain bikes, city commuters, helmets, and locks.',
    count: 18,
  },
  {
    id: 'tents',
    name: 'Camping & Outdoors',
    slug: 'tents',
    description: 'Dome tents, sleeping bags, trekking poles, and backpacks.',
    count: 15,
  },
  {
    id: 'gaming',
    name: 'Gaming & VR',
    slug: 'gaming',
    description: 'Consoles, VR headsets, controllers, and party setups.',
    count: 12,
  },
  {
    id: 'audio',
    name: 'Audio & Music',
    slug: 'audio',
    description: 'Speakers, microphones, acoustic guitars, and MIDI gear.',
    count: 14,
  },
  {
    id: 'tools',
    name: 'Tools & DIY',
    slug: 'tools',
    description: 'Power drills, soldering kits, ladders, and repair sets.',
    count: 21,
  },
  {
    id: 'books',
    name: 'Books & Study',
    slug: 'books',
    description: 'Reference textbooks, calculators, and drafting boards.',
    count: 32,
  },
  {
    id: 'sports',
    name: 'Sports & Fitness',
    slug: 'sports',
    description: 'Badminton rackets, footballs, cricket kits, and yoga mats.',
    count: 19,
  },
];

function CategoryIcon({ slug }) {
  const props = { size: 22, strokeWidth: 1.6, className: 'text-[#f2f2ef]' };
  switch (slug) {
    case 'cameras':
      return <Camera {...props} />;
    case 'bikes':
      return <Bike {...props} />;
    case 'tents':
      return <Tent {...props} />;
    case 'gaming':
      return <Gamepad2 {...props} />;
    case 'audio':
      return <Headphones {...props} />;
    case 'tools':
      return <Wrench {...props} />;
    case 'books':
      return <BookOpen {...props} />;
    case 'sports':
    default:
      return <Dumbbell {...props} />;
  }
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/categories`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json && Array.isArray(json.data) && json.data.length > 0) {
          setCategories(
            json.data.map((c) => ({
              ...c,
              description:
                c.description || `Browse ${c.name.toLowerCase()} available near you.`,
            }))
          );
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#121212] text-[#f2f2ef] py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-white/50 font-medium">
              Browse by category
            </span>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#f2f2ef] mt-2">
              All Categories
            </h1>
            <p className="text-white/60 mt-3 max-w-xl">
              Discover gear, tools, and everyday essentials shared by neighbors around KIIT, Patia, and Bhubaneswar.
            </p>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#f2f2ef] text-[#121212] font-semibold text-sm hover:bg-neutral-200 transition-colors self-start md:self-auto"
          >
            Explore all listings
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-48 bg-[#181817] border border-white/10 animate-pulse p-6"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id || cat.slug}
                href={`/explore?category=${encodeURIComponent(cat.slug || cat.id)}`}
                className="group bg-[#181817] border border-white/10 hover:border-white/30 p-6 flex flex-col justify-between transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 bg-[#242423] border border-white/10 flex items-center justify-center">
                    <CategoryIcon slug={cat.slug} />
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-white/40 group-hover:text-[#f2f2ef] transition-colors"
                  />
                </div>

                <div className="mt-8">
                  <h2 className="text-lg font-semibold text-[#f2f2ef] tracking-tight">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-white/55 mt-1.5 line-clamp-2">
                    {cat.description}
                  </p>
                  {cat.count ? (
                    <p className="text-xs text-white/40 mt-4 uppercase tracking-wider">
                      {cat.count} items nearby
                    </p>
                  ) : null}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
