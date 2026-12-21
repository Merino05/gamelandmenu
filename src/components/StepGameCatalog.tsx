import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bag2,
  Danger,
  Driver,
  Setting4,
} from 'iconsax-react';
import { GAME_CATEGORIES } from '@/data/mockData';
import {
  ConsoleModel,
  GameCategory,
  GameItem,
  StorageOption,
} from '@/types/shop';
import { GradientCard } from '@/components/ui/gradient-card';
import { EarwigSearchInput } from '@/components/ui/earwig-glow-input';
import { formatNumberFa, formatToman } from '@/utils/formatters';
import { cn } from '@/lib/utils';

type SortMode = 'featured' | 'rating' | 'size-asc' | 'price-asc';

interface StepGameCatalogProps {
  games: GameItem[];
  selectedConsole: ConsoleModel;
  selectedStorage: StorageOption;
  availableCapacityGb: number;
  selectedGameIds: string[];
  onToggleGame: (game: GameItem) => void;
  onOpenGameDetail: (game: GameItem) => void;
  onBack: () => void;
  onNext: () => void;
}

export const StepGameCatalog: React.FC<StepGameCatalogProps> = ({
  games,
  selectedConsole,
  selectedStorage,
  availableCapacityGb,
  selectedGameIds,
  onToggleGame,
  onOpenGameDetail,
  onBack,
  onNext,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<GameCategory>('all');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [showSortDrawer, setShowSortDrawer] = useState(false);

  const selectedGames = useMemo(
    () => games.filter((g) => selectedGameIds.includes(g.id)),
    [games, selectedGameIds]
  );

  const totalUsedGb = useMemo(
    () => selectedGames.reduce((sum, g) => sum + g.sizeGb, 0),
    [selectedGames]
  );

  const gamesTotalPrice = useMemo(
    () => selectedGames.reduce((sum, g) => sum + g.priceToman, 0),
    [selectedGames]
  );

  const usagePercent = Math.min(
    100,
    Math.round((totalUsedGb / Math.max(1, availableCapacityGb)) * 100)
  );
  const isOverCapacity = totalUsedGb > availableCapacityGb;
  const isNearCapacity = !isOverCapacity && usagePercent >= 85;

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = games.filter((game) => {
      const matchesCategory =
        activeCategory === 'all' || game.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        game.title.toLowerCase().includes(q) ||
        game.persianTitle.toLowerCase().includes(q) ||
        game.studio.toLowerCase().includes(q) ||
        game.categoryLabel.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'rating') return b.rating - a.rating;
      if (sortMode === 'size-asc') return a.sizeGb - b.sizeGb;
      if (sortMode === 'price-asc') return a.priceToman - b.priceToman;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0) || b.rating - a.rating;
    });
  }, [games, searchQuery, activeCategory, sortMode]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-5 sm:space-y-6"
    >
      {/* Heading + Live Storage Meter Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs font-bold text-violet-600 dark:text-violet-400">
            مرحله ۰۳ · منوی بازی‌های {selectedConsole.name}
          </p>
          <h2 className="mt-1.5 text-xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance">
            بازی‌های دلخواه خود را انتخاب کنید
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            با لمس هر کارت، گالری تصاویر، امتیاز متاکریتیک و جزئیات کامل نسخه نصبی را مشاهده کنید.
          </p>
        </div>

        {/* Live Storage Bar */}
        <div
          className={cn(
            'lg:col-span-5 rounded-2xl border p-4 sm:p-5 flex flex-col justify-between transition-colors',
            isOverCapacity
              ? 'border-rose-500/50 bg-rose-50/70 dark:bg-rose-950/25 dark:border-rose-500/40'
              : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111520]'
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 min-w-0">
              <Driver
                size={18}
                variant="Bulk"
                color="currentColor"
                className="shrink-0 text-violet-600 dark:text-violet-400"
              />
              <span className="truncate">{selectedStorage.title}</span>
            </div>
            <span className="font-mono-num text-xs font-bold text-slate-900 dark:text-white shrink-0">
              {formatNumberFa(totalUsedGb)} / {formatNumberFa(availableCapacityGb)} GB
            </span>
          </div>

          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className={cn(
                'h-full rounded-full transition-all duration-300',
                isOverCapacity
                  ? 'bg-rose-600'
                  : isNearCapacity
                  ? 'bg-amber-500'
                  : 'bg-violet-600'
              )}
              style={{ width: `${usagePercent}%` }}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            {isOverCapacity ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700 dark:text-rose-300">
                <Danger size={15} variant="Bulk" color="currentColor" className="shrink-0" />
                <span>حجم انتخابی از ظرفیت آزاد بیشتر است</span>
              </span>
            ) : (
              <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                باقیمانده: {formatNumberFa(Math.max(0, availableCapacityGb - totalUsedGb))} GB
              </span>
            )}
            <span className="font-bold text-slate-900 dark:text-white tabular-nums">
              {formatNumberFa(selectedGames.length)} بازی · {formatToman(gamesTotalPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Uiverse Conic-Glow Search Engine + Category Filters */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#111520] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3.5">
          <div className="flex-1">
            <EarwigSearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="جستجوی نام بازی (GTA, فوتبال, زلدا...)"
              filterActive={showSortDrawer || sortMode !== 'featured'}
              onFilterClick={() => setShowSortDrawer((prev) => !prev)}
            />
          </div>

          <div
            className={cn(
              'items-center gap-2 shrink-0',
              showSortDrawer ? 'flex' : 'hidden md:flex'
            )}
          >
            <Setting4
              size={18}
              variant="Bulk"
              color="currentColor"
              className="text-slate-400 shrink-0"
            />
            <select
              aria-label="مرتب‌سازی بازی‌ها"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="min-h-[48px] w-full md:w-auto rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:border-violet-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
            >
              <option value="featured">مرتب‌سازی: پیشنهاد فروشگاه</option>
              <option value="rating">مرتب‌سازی: بالاترین امتیاز</option>
              <option value="size-asc">مرتب‌سازی: کمترین حجم (GB)</option>
              <option value="price-asc">مرتب‌سازی: ارزان‌ترین تعرفه</option>
            </select>
          </div>
        </div>

        {/* Category Segmented Controls (Mobile-friendly horizontal swipe) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {GAME_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'min-h-[42px] rounded-xl px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0',
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Games Grid */}
      {filteredGames.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-slate-800 dark:bg-[#111520]/60">
          <p className="text-base font-bold text-slate-900 dark:text-white">
            بازی مطابقی با جستجوی شما پیدا نشد
          </p>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            عبارت جستجو یا دسته‌بندی را تغییر دهید تا تمام عناوین سازگار نمایش داده شوند.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-violet-700"
          >
            نمایش همه بازی‌ها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredGames.map((game) => {
            const isSelected = selectedGameIds.includes(game.id);
            return (
              <GradientCard
                key={game.id}
                gradient={game.gradient}
                badgeText={game.categoryLabel}
                badgeColor={game.badgeColor}
                title={game.title}
                subtitle={game.persianTitle}
                description={game.shortDescription}
                ctaText="تصاویر و جزئیات"
                imageUrl={game.coverImage}
                rating={game.rating}
                sizeGb={game.sizeGb}
                priceFormatted={formatToman(game.priceToman)}
                isSelected={isSelected}
                onOpenDetails={() => onOpenGameDetail(game)}
                onToggleSelect={() => onToggleGame(game)}
              />
            );
          })}
        </div>
      )}

      {/* Navigation & Order Continue Footer Bar */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#111520]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowRight size={18} variant="Linear" color="currentColor" />
          <span>تغییر محل نصب ({selectedStorage.id === 'console' ? 'کنسول' : 'هارد'})</span>
        </button>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
          <div className="flex items-center justify-between sm:block sm:text-left px-1">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {formatNumberFa(selectedGames.length)} بازی ({formatNumberFa(totalUsedGb)} GB)
            </div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white tabular-nums">
              جمع: {formatToman(gamesTotalPrice)}
            </div>
          </div>

          <button
            type="button"
            disabled={selectedGames.length === 0 || isOverCapacity}
            onClick={onNext}
            className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/25 transition-all hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Bag2 size={18} variant="Bold" color="currentColor" />
            <span>بررسی و ارسال به صندوق ({formatNumberFa(selectedGames.length)})</span>
            <ArrowLeft size={18} variant="Bold" color="currentColor" />
          </button>
        </div>
      </div>
    </motion.section>
  );
};
