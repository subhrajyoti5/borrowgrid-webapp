'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { onAuthStateChanged } from 'firebase/auth';
import { Menu, X, Search, MessageCircle, User } from 'lucide-react';
import { auth } from '@/lib/firebase';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      setUser(fbUser);
    });
    return () => unsub();
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white-pure border-b border-grey-border">
      {/* Desktop Navigation */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black-pure rounded-md flex items-center justify-center">
                <span className="text-white-pure font-bold text-sm">BG</span>
              </div>
              <span className="text-lg font-bold text-black-pure hidden sm:inline">
                BorrowGrid
              </span>
            </Link>

            {/* Center Navigation */}
            <div className="flex items-center gap-8">
              <Link
                href="/explore"
                className="text-black-pure hover:text-grey-muted transition-colors text-sm font-medium"
              >
                Explore
              </Link>
              <Link
                href="/categories"
                className="text-black-pure hover:text-grey-muted transition-colors text-sm font-medium"
              >
                Categories
              </Link>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="hidden lg:flex items-center bg-white-off border border-grey-border rounded-pill px-4 py-2 w-64">
                <Search size={18} className="text-grey-muted" />
                <input
                  type="text"
                  placeholder="Search items..."
                  className="bg-transparent ml-3 w-full text-sm focus:outline-none placeholder-grey-muted"
                />
              </div>

              {/* List Item Button */}
              <Link
                href="/list-item"
                className="btn-primary text-sm"
              >
                List an Item
              </Link>

              {/* Icons */}
              <Link
                href="/messages"
                className="p-2 hover:bg-white-off rounded-md transition-colors"
                title="Messages"
              >
                <MessageCircle size={20} className="text-black-pure" />
              </Link>

              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="text-black-pure hover:text-grey-muted transition-colors text-sm font-medium"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/profile"
                    className="p-2 hover:bg-white-off transition-colors"
                    title="Profile"
                  >
                    <User size={20} className="text-black-pure" />
                  </Link>
                </>
              ) : (
                <Link
                  href="/login"
                  className="text-black-pure hover:text-grey-muted transition-colors text-sm font-medium"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black-pure rounded-md flex items-center justify-center">
              <span className="text-white-pure font-bold text-sm">BG</span>
            </div>
            <span className="text-lg font-bold text-black-pure">BorrowGrid</span>
          </Link>

          {/* Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 hover:bg-white-off rounded-md transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X size={24} className="text-black-pure" />
            ) : (
              <Menu size={24} className="text-black-pure" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-grey-border bg-white-off">
            <div className="px-4 py-4 space-y-4">
              {/* Mobile Search */}
              <div className="flex items-center bg-white-pure border border-grey-border rounded-md px-3 py-2">
                <Search size={18} className="text-grey-muted" />
                <input
                  type="text"
                  placeholder="Search items..."
                  className="bg-transparent ml-3 w-full text-sm focus:outline-none placeholder-grey-muted"
                />
              </div>

              {/* Mobile Menu Items */}
              <Link
                href="/explore"
                className="block py-2 text-black-pure hover:text-grey-muted font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Explore
              </Link>
              <Link
                href="/categories"
                className="block py-2 text-black-pure hover:text-grey-muted font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Categories
              </Link>
              <Link
                href="/list-item"
                className="block py-2 text-black-pure hover:text-grey-muted font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                List an Item
              </Link>

              {/* Mobile Action Buttons */}
              <div className="border-t border-grey-border pt-4 space-y-3">
                <Link
                  href="/messages"
                  className="block py-2 text-black-pure hover:text-grey-muted font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Messages
                </Link>
                <Link
                  href="/dashboard"
                  className="block py-2 text-black-pure hover:text-grey-muted font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  href="/login"
                  className="btn-primary block text-center text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="btn-secondary block text-center text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
