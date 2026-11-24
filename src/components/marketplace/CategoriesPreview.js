import Link from 'next/link';

const CATEGORIES = [
  { id: 1, name: 'Electronics', slug: 'electronics', emoji: '📱' },
  { id: 2, name: 'Sports & Outdoor', slug: 'sports-outdoor', emoji: '⛺' },
  { id: 3, name: 'Books & Media', slug: 'books-media', emoji: '📚' },
  { id: 4, name: 'Kitchen & Dining', slug: 'kitchen-dining', emoji: '🍳' },
  { id: 5, name: 'Home & Garden', slug: 'home-garden', emoji: '🏠' },
  { id: 6, name: 'Tools & Equipment', slug: 'tools-equipment', emoji: '🔧' },
  { id: 7, name: 'Fashion & Accessories', slug: 'fashion-accessories', emoji: '👜' },
  { id: 8, name: 'Party & Events', slug: 'party-events', emoji: '🎉' },
];

export default function CategoriesPreview() {
  return (
    <section className="bg-white-off py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black-pure mb-4">
            Browse by Category
          </h2>
          <p className="text-lg text-charcoal">
            Find exactly what you&apos;re looking for
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group bg-white-pure border border-grey-border rounded-xl p-6 hover:shadow-card transition-all duration-200 text-center"
            >
              <div className="text-4xl mb-3">
                {category.emoji}
              </div>
              <p className="font-semibold text-black-pure group-hover:text-grey-muted transition-colors">
                {category.name}
              </p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/categories"
            className="btn-secondary"
          >
            View All Categories
          </Link>
        </div>
      </div>
    </section>
  );
}
