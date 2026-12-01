import Link from 'next/link';
import { Search } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-white-pure py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black-pure leading-[1.02] tracking-[-0.04em] mb-6">
            <span className="block">Borrow what you need.</span>
            <span className="block text-grey-muted">Lend what you don&apos;t.</span>
          </h1>

          <p className="text-lg md:text-xl text-charcoal mb-10 leading-relaxed">
            Join thousands of people borrowing and lending items in your community. 
            Save money on things you need temporarily.
          </p>

          {/* Search Bar */}
          <div className="mb-8 flex flex-col sm:flex-row gap-3 justify-center">
            <div className="flex-1 max-w-md flex items-center bg-white-off border-2 border-grey-border rounded-pill px-6 py-3">
              <Search size={20} className="text-grey-muted flex-shrink-0" />
              <input
                type="text"
                placeholder="What do you need?"
                className="bg-transparent ml-4 w-full text-black-pure placeholder-grey-muted focus:outline-none"
              />
            </div>
            <Link
              href="/search"
              className="btn-primary px-8 whitespace-nowrap"
            >
              Search
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/explore"
              className="btn-primary"
            >
              Browse Listings
            </Link>
            <Link
              href="/list-item"
              className="btn-secondary"
            >
              Start Lending
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center text-sm text-grey-muted">
            <div>
              <p className="font-semibold text-black-pure">Safe & Verified</p>
              <p>All users are verified</p>
            </div>
            <div>
              <p className="font-semibold text-black-pure">Easy Returns</p>
              <p>Flexible rental periods</p>
            </div>
            <div>
              <p className="font-semibold text-black-pure">Peace of Mind</p>
              <p>Secure transactions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
