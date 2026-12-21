import React from 'react';
import { Bag2, LogoutCurve, Moon, Sun1, User } from 'iconsax-react';
import { SHOP_CONFIG } from '@/data/mockData';
import { CustomerSession } from '@/types/shop';
import { formatNumberFa } from '@/utils/formatters';
import { cn } from '@/lib/utils';

export type OrderStep = 1 | 2 | 3 | 4;

interface ShopHeaderProps {
  currentStep: OrderStep;
  maxReachedStep: OrderStep;
  selectedGamesCount: number;
  isDark: boolean;
  customer: CustomerSession;
  onNavigateStep: (step: OrderStep) => void;
  onOpenCart: () => void;
  onToggleTheme: () => void;
  onLogout: () => void;
}

const STEPS: Array<{ id: OrderStep; label: string }> = [
  { id: 1, label: '۱. انتخاب کنسول' },
  { id: 2, label: '۲. کنسول یا هارد' },
  { id: 3, label: '۳. منوی بازی‌ها' },
  { id: 4, label: '۴. ارسال به صندوق' },
];

export const ShopHeader: React.FC<ShopHeaderProps> = ({
  currentStep,
  maxReachedStep,
  selectedGamesCount,
  isDark,
  customer,
  onNavigateStep,
  onOpenCart,
  onToggleTheme,
  onLogout,
}) => {
  const progressPercent = currentStep * 25;

  return (
    <div className="print:hidden">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#080a0f]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-2.5 sm:py-3.5">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigateStep(1)}
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
          >
            {SHOP_CONFIG.brandPersian}
          </button>

          {/* Zone 2: 4 Single-line Step Navigation Links */}
          <nav
            aria-label="مراحل سفارش"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {STEPS.map((step) => {
              const isActive = currentStep === step.id;
              const isReachable = step.id <= maxReachedStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  disabled={!isReachable}
                  onClick={() => isReachable && onNavigateStep(step.id)}
                  className={cn(
                    'relative py-1 transition-colors whitespace-nowrap shrink-0',
                    isActive
                      ? 'font-bold text-violet-600 dark:text-violet-400'
                      : isReachable
                      ? 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      : 'cursor-not-allowed text-slate-400/60 dark:text-slate-600'
                  )}
                >
                  {step.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-violet-600 dark:bg-violet-400" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-violet-700 whitespace-nowrap shrink-0"
          >
            <Bag2 size={16} variant="Bold" color="currentColor" />
            <span>سبد سفارش ({formatNumberFa(selectedGamesCount)})</span>
          </button>
        </div>
      </header>

      {/* Gaming Stage Progress & Customer HUD Sub-Toolbar */}
      <div className="border-b border-slate-200/70 bg-slate-50/85 dark:border-slate-800/70 dark:bg-[#0d1018]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-2.5 text-xs">
          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
              <User
                size={15}
                variant="Bulk"
                color="currentColor"
                className="text-violet-600 dark:text-violet-400"
              />
              <span>{customer.username}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num" dir="ltr">
              {customer.phone}
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline text-slate-500 dark:text-slate-400">
              {SHOP_CONFIG.branchLabel}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Compact Mission Progress Meter */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-violet-600 dark:text-violet-400 tabular-nums">
                مرحله {formatNumberFa(currentStep)} از ۴
              </span>
              <div className="h-1.5 w-16 sm:w-24 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-violet-600 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {isDark ? (
                <>
                  <Sun1 size={15} variant="Bulk" color="currentColor" className="text-amber-400" />
                  <span>حالت روشن</span>
                </>
              ) : (
                <>
                  <Moon size={15} variant="Bulk" color="currentColor" className="text-violet-600" />
                  <span>حالت تاریک</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-600 transition-colors hover:text-rose-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-rose-400"
            >
              <LogoutCurve size={15} variant="Linear" color="currentColor" />
              <span className="hidden sm:inline">تغییر مشتری</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
