import { useState } from 'react';
import { stories } from '../data/mockData';
import { useCatalogStore } from '../store/catalogStore';
import StoryViewer from './StoryViewer';

// The shoppable-stories strip — the most literal "Instagram Shopping"
// reference on the site: seller circles with a gradient ring, tapping one
// opens a full story with a buy card pinned to whatever's tagged in it.
export default function StoriesBar() {
  const [openIndex, setOpenIndex] = useState(null);
  const getSeller = useCatalogStore((s) => s.getSeller);

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 pt-6 pb-2">
        <div className="flex items-center gap-5 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none">
          {stories.map((story, idx) => {
            const seller = getSeller(story.sellerId);
            if (!seller) return null;
            return (
              <button
                key={story._id}
                onClick={() => setOpenIndex(idx)}
                className="flex flex-col items-center gap-1.5 shrink-0 group"
              >
                <span className="w-16 h-16 rounded-full p-[2.5px] bg-gradient-to-tr from-gold via-rose to-lilac group-hover:scale-105 transition-transform duration-200">
                  <span className="block w-full h-full rounded-full p-[2.5px] bg-blush">
                    <img
                      src={seller.avatar}
                      alt=""
                      className="w-full h-full rounded-full object-cover"
                    />
                  </span>
                </span>
                <span className="text-[11px] text-plum/60 max-w-[70px] truncate">
                  {seller.shopName.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {openIndex !== null && (
        <StoryViewer
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
