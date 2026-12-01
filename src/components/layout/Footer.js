'use client';

import Link from 'next/link';
import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { REGISTER_URL } from '../lib/site';

export default function Footer() {
  return (
    <footer className="bg-[#090909] text-[#f2f2ef] border-t border-white/10 pt-16 pb-6 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Top Row: Tagline + Socials on Left, 3 Link Columns on Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16">
          {/* Brand & Socials */}
          <div id="community" className="md:col-span-5 space-y-6 scroll-mt-24">
            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              Borrowgrid is the modern and intuitive way to borrow &amp; lend gear in your neighborhood.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/35 transition-colors"
              >
                <Twitter size={15} strokeWidth={1.6} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/35 transition-colors"
              >
                <Instagram size={15} strokeWidth={1.6} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/35 transition-colors"
              >
                <Youtube size={15} strokeWidth={1.6} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/35 transition-colors"
              >
                <Linkedin size={15} strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#f2f2ef]">Product</h3>
            <ul className="space-y-2.5 text-sm text-white/55">
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  How it works
                </Link>
              </li>
              <li>
                <Link href={REGISTER_URL} className="hover:text-white transition-colors">
                  Get started
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#f2f2ef]">Resources</h3>
            <ul className="space-y-2.5 text-sm text-white/55">
              <li>
                <Link href="/#community" className="hover:text-white transition-colors">
                  Community stories
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  Safety guidelines
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#f2f2ef]">Company</h3>
            <ul className="space-y-2.5 text-sm text-white/55">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Link href="/" className="hover:text-white transition-colors">
                  Careers
                </Link>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-white/80 font-medium">
                  We&apos;re hiring
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Outlined Wordmark */}
        <div
          className="select-none pointer-events-none text-center font-bold uppercase tracking-[0.08em] leading-none py-2"
          style={{
            fontSize: 'clamp(3.2rem, 12.5vw, 11rem)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.22)',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 95%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 95%)',
          }}
          aria-hidden="true"
        >
          BORROWGRID
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/10 pt-5 mt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Borrowgrid / Borrow what you need</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-white transition-colors">
              Security
            </Link>
            <Link href="/" className="hover:text-white transition-colors">
              Terms of service
            </Link>
            <Link href="/" className="hover:text-white transition-colors">
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
