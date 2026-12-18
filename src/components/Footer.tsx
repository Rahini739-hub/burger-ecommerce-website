import type { CategoryId } from '../types/menu';

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onScrollToOffers: () => void;
}

export function Footer({ onSelectCategory, onScrollToOffers }: FooterProps) {
  return (
    <footer className="mt-16 px-4 sm:px-6 lg:px-10 pb-10">
      <div className="max-w-[1280px] mx-auto glass-bark rounded-[28px] p-8 sm:p-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#D8C3A5]/15">
          <div className="md:col-span-5">
            <h2 className="text-2xl text-[#D8C3A5]">Ember &amp; Crumb</h2>
            <p className="mt-3 text-sm text-[#D8C3A5]/78 max-w-sm leading-relaxed">
              Good Food, Good Mood! Small-batch smash burgers, wood-fired sourdough pies,
              hand-rolled pasta, and house espresso tonics fired fresh daily.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm text-[#B65335] mb-3">Menu Categories</h3>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#D8C3A5]/85">
              {(['burgers', 'pizza', 'sandwiches', 'pasta', 'drinks', 'desserts'] as CategoryId[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="text-left capitalize hover:text-[#fff6ea] transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm text-[#B65335] mb-3">Kitchen Hours</h3>
            <p className="text-sm text-[#D8C3A5]/85">Daily · 11:00 AM – 11:30 PM</p>
            <p className="mt-1 text-xs text-[#D8C3A5]/65">Free courier drop over $35</p>
            <button
              type="button"
              onClick={onScrollToOffers}
              className="mt-4 text-xs text-[#D8C3A5] underline underline-offset-4 decoration-[#B65335] hover:text-white cursor-pointer"
            >
              View Active Codes
            </button>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#D8C3A5]/65">
          <span>© 2026 Ember &amp; Crumb Kitchen. All rights reserved.</span>
          <span>Fresh plates · Zero compromise</span>
        </div>
      </div>
    </footer>
  );
}
