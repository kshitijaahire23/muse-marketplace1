import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { stories } from '../data/mockData';
import { useCatalogStore } from '../store/catalogStore';
import { useCartStore } from '../store/cartStore';

function formatINR(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

// Full-screen story viewer: progress bars, tap-to-advance, and a buy card
// for whatever product is tagged on the current slide — the "actual story
// with buying options in it" the header nav points at.
export default function StoryViewer({ startIndex, onClose }) {
  const [storyIndex, setStoryIndex] = useState(startIndex);
  const [slideIndex, setSlideIndex] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const getSeller = useCatalogStore((s) => s.getSeller);
  const getProduct = useCatalogStore((s) => s.getProduct);
  const navigate = useNavigate();

  const story = stories[storyIndex];
  const seller = story && getSeller(story.sellerId);
  const slide = story && story.slides[slideIndex];
  const product = slide && getProduct(slide.productId);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storyIndex, slideIndex]);

  if (!story) return null;

  const goNext = () => {
    if (slideIndex < story.slides.length - 1) {
      setSlideIndex(slideIndex + 1);
    } else if (storyIndex < stories.length - 1) {
      setStoryIndex(storyIndex + 1);
      setSlideIndex(0);
    } else {
      onClose();
    }
  };

  const goPrev = () => {
    if (slideIndex > 0) {
      setSlideIndex(slideIndex - 1);
    } else if (storyIndex > 0) {
      setStoryIndex(storyIndex - 1);
      setSlideIndex(0);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-plum/90 backdrop-blur-sm flex items-center justify-center px-4">
      <button
        onClick={onClose}
        aria-label="Close story"
        className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
      </button>

      <div className="relative w-full max-w-sm aspect-[9/16] rounded-card overflow-hidden bg-plum shadow-soft">
        {/* progress bars */}
        <div className="absolute top-3 left-3 right-3 z-20 flex gap-1.5">
          {story.slides.map((_, i) => (
            <div key={i} className="h-[3px] flex-1 rounded-full bg-white/30 overflow-hidden">
              <div
                className={`h-full bg-white ${i < slideIndex ? 'w-full' : i === slideIndex ? 'w-full animate-[storyProgress_5s_linear]' : 'w-0'}`}
              />
            </div>
          ))}
        </div>

        {/* seller header */}
        <div className="absolute top-7 left-3 right-3 z-20 flex items-center gap-2">
          <img src={seller.avatar} alt="" className="w-8 h-8 rounded-full object-cover ring-2 ring-white/70" />
          <span className="text-white text-sm font-medium">{seller.shopName}</span>
          <span className="text-white/60 text-xs">{seller.handle}</span>
        </div>

        {/* tap zones */}
        <button aria-label="Previous" onClick={goPrev} className="absolute left-0 top-0 w-1/3 h-full z-10" />
        <button aria-label="Next" onClick={goNext} className="absolute right-0 top-0 w-1/3 h-full z-10" />

        <img src={slide.media} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-transparent to-plum/30 pointer-events-none" />

        {slide.caption && (
          <p className="absolute bottom-28 left-4 right-4 text-white text-sm font-medium z-20 pointer-events-none">
            {slide.caption}
          </p>
        )}

        {product && (
          <div className="absolute bottom-4 left-4 right-4 z-20 bg-white/95 backdrop-blur-sm rounded-card p-3 flex items-center gap-3">
            <img src={product.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium leading-snug truncate">{product.name}</p>
              <p className="text-xs text-plum/50">{formatINR(product.onSale ? product.salePrice : product.price)}</p>
            </div>
            <button
              onClick={() => addItem(product._id)}
              className="shrink-0 text-xs font-medium bg-plum text-blush rounded-pin px-3.5 py-2 hover:bg-rose-dark transition-colors"
            >
              Add to cart
            </button>
            <button
              onClick={() => { onClose(); navigate(`/shop/${seller._id}`); }}
              aria-label="View shop"
              className="shrink-0 w-8 h-8 rounded-full border border-plum/15 flex items-center justify-center hover:bg-petal-light transition-colors"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3D2C33" strokeWidth="2"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
