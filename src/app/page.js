import Hero from '@/components/marketplace/Hero';
import CategoriesPreview from '@/components/marketplace/CategoriesPreview';

export default function Home() {
  return (
    <div className="min-h-screen bg-white-pure">
      <Hero />
      <CategoriesPreview />
    </div>
  );
}
