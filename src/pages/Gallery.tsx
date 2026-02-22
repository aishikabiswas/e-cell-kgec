import { Link } from 'react-router-dom';
import { ArrowLeft, Images } from 'lucide-react';
import Marquee from '../components/Marquee';

// All images referenced across the site (public folder)
const allGalleryImages = [
  // gallery
  '/gallery/1.jpg',
  '/gallery/1 (1).jpg',
  '/gallery/2.jpg',
  '/gallery/2 (1).jpg',
  '/gallery/3.jpg',
  '/gallery/3 (1).jpg',
  '/gallery/4.jpg',
  '/gallery/4 (1).jpg',
  '/gallery/5.jpg',
  '/gallery/5 (1).jpg',
  '/gallery/6.jpg',
  '/gallery/6 (1).jpg',
  // e-summit
  '/e-summit/hero.jpg',
  '/e-summit/cipher.jpg',
  '/e-summit/stock-war.jpg',
  '/e-summit/biz-quiz.jpg',
  '/e-summit/chase-the-case.jpg',
  '/e-summit/1.jpg',
  '/e-summit/2.jpg',
  '/e-summit/3.jpg',
  '/e-summit/4.jpg',
  '/e-summit/5.jpg',
  '/e-summit/6.jpg',
  '/e-summit/7.jpg',
  '/e-summit/8.jpg',
  // lumora
  '/lumora/hero.jpg',
  '/lumora/sub.jpeg',
  '/lumora/sash.jpg',
  '/lumora/sush.jpg',
  '/lumora/1.jpg',
  '/lumora/2.jpg',
  '/lumora/3.jpg',
  '/lumora/4.jpg',
  '/lumora/5.jpg',
  '/lumora/6.jpg',
  '/lumora/7.jpg',
  // speakers
  '/speakers/Pauline-Laravoire.jpg',
  '/speakers/Vishnu-Mohta.webp',
  '/speakers/Smriti-Tomar.jpg',
  '/speakers/Pranab-Dan.jpg',
  '/speakers/Vivek-Dahiya.webp',
  '/speakers/Rajeev-YSR.jpg',
  '/speakers/Saurabh-Jain.jpg',
  '/speakers/ridhima-arora.webp',
  '/speakers/paresh-gupta.jpg',
  '/speakers/jaya-jha.webp',
  '/speakers/Arijit-Bhattacharyya.webp',
  '/speakers/garima-mehta.jpg',
  '/speakers/Deepak-Pareek.jpg',
];

function ImageCard({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="w-[280px] h-[200px] rounded-xl overflow-hidden border-2 border-[var(--border)] shrink-0 transition-transform duration-300 hover:scale-105 hover:border-[var(--accent)]/50">
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
}

export default function GalleryPage() {
  const imageCards = allGalleryImages.map((src, i) => (
    <ImageCard key={`${src}-${i}`} src={src} alt={`Gallery ${i + 1}`} />
  ));

  return (
    <main className="relative min-h-screen bg-[var(--bg-primary)]">
      {/* Background grid - overall */}
      <div className="fixed inset-0 hero-grid-overlay opacity-50 pointer-events-none z-0" />
      {/* Hero */}
      <section className="relative pt-[calc(72px+4rem)] pb-8 overflow-hidden z-10">
        <div className="absolute -top-32 left-[-60px] w-[500px] h-[400px] rounded-full bg-[var(--accent)] opacity-[0.07] blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] text-sm font-medium mb-6 transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[var(--accent-dim)] text-[var(--accent)] flex items-center justify-center">
              <Images size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[var(--text-primary)]">Event <span className="text-[var(--accent)]">Gallery</span></h1>
              <p className="text-[var(--text-secondary)] mt-1">Highlights from our flagship events</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 vertical marquee columns - slower speed */}
      <section className="relative py-8 overflow-hidden min-h-[600px] px-6 z-10">
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 h-[500px] md:h-[600px]">
          <Marquee vertical className="h-full min-h-0 [--duration:75s] [--gap:1rem]" pauseOnHover>
            {imageCards}
          </Marquee>
          <Marquee vertical className="h-full min-h-0 [--duration:85s] [--gap:1rem]" reverse pauseOnHover>
            {imageCards}
          </Marquee>
          <Marquee vertical className="hidden md:block h-full min-h-0 [--duration:78s] [--gap:1rem]" pauseOnHover>
            {imageCards}
          </Marquee>
          <Marquee vertical className="hidden md:block h-full min-h-0 [--duration:82s] [--gap:1rem]" reverse pauseOnHover>
            {imageCards}
          </Marquee>
        </div>
      </section>
    </main>
  );
}
