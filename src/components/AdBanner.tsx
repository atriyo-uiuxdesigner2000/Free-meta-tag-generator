interface AdBannerProps {
  slot: 'top-leaderboard' | 'bottom-footer';
}

export function AdBanner({ slot }: AdBannerProps) {
  const isTop = slot === 'top-leaderboard';

  return (
    <aside
      aria-label={isTop ? 'Top advertisement banner' : 'Footer advertisement banner'}
      className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8"
    >
      <div
        className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-white/70 px-4 text-center ${
          isTop ? 'min-h-[72px] py-2.5' : 'min-h-[90px] py-4'
        }`}
      >
        <span className="text-[11px] font-medium tracking-wide text-[#64748B]">
          Advertisement
        </span>
        <span className="mt-0.5 text-xs text-slate-400">
          {isTop
            ? 'Responsive Leaderboard Slot (728 × 90 desktop · 320 × 50 mobile)'
            : 'Responsive Footer Banner Slot (970 × 90 / 728 × 90)'}
        </span>
      </div>
    </aside>
  );
}
