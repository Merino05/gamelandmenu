import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Add,
  Award,
  Clock,
  CloseCircle,
  Driver,
  Profile2User,
  Star1,
  TickCircle,
  Trash,
} from 'iconsax-react';
import { GameItem } from '@/types/shop';
import { formatNumberFa, formatToman } from '@/utils/formatters';
import { cn } from '@/lib/utils';

interface GameDetailModalProps {
  game: GameItem | null;
  isSelected: boolean;
  onClose: () => void;
  onToggleSelect: (game: GameItem) => void;
}

export const GameDetailModal: React.FC<GameDetailModalProps> = ({
  game,
  isSelected,
  onClose,
  onToggleSelect,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [game?.id]);

  useEffect(() => {
    if (!game) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [game, onClose]);

  const gallery = game
    ? [{ url: game.coverImage, caption: game.persianTitle }, ...game.screenshots]
    : [];

  return (
    <AnimatePresence>
      {game && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-game-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden',
              'rounded-t-3xl sm:rounded-3xl border shadow-2xl',
              'bg-white border-slate-200 text-slate-900',
              'dark:bg-[#111520] dark:border-slate-800 dark:text-slate-100'
            )}
          >
            {/* Mobile drag affordance */}
            <div className="sm:hidden mx-auto mt-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن جزئیات بازی"
              className="absolute left-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <CloseCircle size={22} variant="Bold" color="currentColor" />
            </button>

            {/* Scrollable Body */}
            <div className="overflow-y-auto">
              {/* Main Gallery Frame */}
              <div className="relative aspect-[16/9] w-full bg-slate-900">
                <img
                  src={gallery[activeImageIdx]?.url || game.coverImage}
                  alt={gallery[activeImageIdx]?.caption || game.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute inset-x-5 bottom-4 sm:inset-x-7 sm:bottom-5 flex flex-col gap-1 text-white">
                  <div className="flex items-center gap-2 text-xs text-white/80">
                    <span>{game.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{game.studio}</span>
                  </div>
                  <h2
                    id="modal-game-title"
                    className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight"
                  >
                    {game.title}
                  </h2>
                  <p className="text-sm text-white/85">{game.persianTitle}</p>
                </div>
              </div>

              {/* Thumbnail Strip */}
              {gallery.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto border-b border-slate-200 px-5 py-3 dark:border-slate-800 sm:px-7">
                  {gallery.map((shot, idx) => (
                    <button
                      key={`${shot.url}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={cn(
                        'relative h-14 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all',
                        activeImageIdx === idx
                          ? 'border-violet-600 dark:border-violet-400 scale-[1.02]'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      )}
                    >
                      <img
                        src={shot.url}
                        alt={shot.caption}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                  <span className="mr-auto text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
                    {gallery[activeImageIdx]?.caption}
                  </span>
                </div>
              )}

              {/* Metrics & Details */}
              <div className="p-5 sm:p-7 space-y-6">
                {/* 4 Clean Spec Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Star1 size={15} variant="Bulk" color="currentColor" className="text-amber-500" />
                      <span>امتیاز کاربران</span>
                    </div>
                    <div className="mt-1 font-mono-num text-lg font-bold text-slate-900 dark:text-white">
                      {game.rating.toFixed(1)} / 5
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Award size={15} variant="Bulk" color="currentColor" className="text-emerald-500" />
                      <span>متاکریتیک</span>
                    </div>
                    <div className="mt-1 font-mono-num text-lg font-bold text-slate-900 dark:text-white">
                      {game.metacritic} / 100
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Driver size={15} variant="Bulk" color="currentColor" className="text-violet-500" />
                      <span>حجم دیتا</span>
                    </div>
                    <div className="mt-1 font-mono-num text-lg font-bold text-slate-900 dark:text-white">
                      {formatNumberFa(game.sizeGb)} GB
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Profile2User size={15} variant="Bulk" color="currentColor" className="text-sky-500" />
                      <span>تعداد بازیکن</span>
                    </div>
                    <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      {game.players}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    توضیحات و جزئیات نسخه نصبی
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {game.fullDescription}
                  </p>
                </div>

                {/* Highlights */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    ویژگی‌های این پکیج
                  </h3>
                  <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {game.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200"
                      >
                        <TickCircle
                          size={16}
                          variant="Bold"
                          color="currentColor"
                          className="shrink-0 text-emerald-500"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Release & Consoles line */}
                <div className="flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Clock size={15} variant="Linear" color="currentColor" />
                    <span>سال انتشار: {formatNumberFa(game.releaseYear)}</span>
                  </div>
                  <span aria-hidden="true">·</span>
                  <div>
                    پلتفرم‌های سازگار:{' '}
                    <span className="font-display font-semibold text-slate-800 dark:text-slate-200">
                      {game.consoles.map((c) => c.toUpperCase()).join(' / ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-slate-50/95 px-5 py-4 backdrop-blur-md dark:border-slate-800 dark:bg-[#0e121c]/95 sm:px-7">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">هزینه نصب این عنوان</div>
                <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
                  {formatToman(game.priceToman)}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleSelect(game)}
                className={cn(
                  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white transition-all active:scale-[0.98]',
                  isSelected
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-600/25'
                )}
              >
                {isSelected ? (
                  <>
                    <Trash size={18} variant="Bulk" color="currentColor" />
                    <span>حذف از لیست نصب</span>
                  </>
                ) : (
                  <>
                    <Add size={18} variant="Bold" color="currentColor" />
                    <span>افزودن به لیست نصب</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
